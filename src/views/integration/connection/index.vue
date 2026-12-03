<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="连接名称 / 站点地址"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="状态">
              <el-select
                v-model="where.status"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="(item, key) in connectionStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="8" :md="8" :sm="24" :xs="24">
            <el-form-item label-width="0px">
              <btn-items
                :wrap="false"
                :items="[
                  { preset: 'search', onClick: () => search() },
                  { preset: 'reset', onClick: () => reset() }
                ]"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </ele-card>

    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <div style="margin-bottom: 12px">
        <el-button type="primary" @click="openAdd">新增连接</el-button>
      </div>
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="integrationConnectionTable"
      >
        <template #name="{ row }">
          <div>{{ row.name }}</div>
          <div style="color: #999; font-size: 12px">{{ row.baseUrl }}</div>
        </template>
        <template #apiKey="{ row }">
          <span style="font-family: monospace">{{ maskKey(row.apiKey) }}</span>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="connectionStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ connectionStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #pricing="{ row }">
          <div>汇率 {{ formatMoney(row.exchangeRate) }}</div>
          <div style="color: #999; font-size: 12px">
            加价 {{ formatMoney(row.priceMarkupPercent) }}% ·
            {{ roundingModeMap[row.priceRoundingMode] || row.priceRoundingMode }}
          </div>
        </template>
        <template #lastPing="{ row }">
          <div>{{ formatDateTime(row.lastPingAt) }}</div>
          <el-tag
            v-if="row.lastPingAt"
            size="small"
            :type="row.lastPingOk ? 'success' : 'danger'"
            :disable-transitions="true"
          >
            {{ row.lastPingOk ? '连接正常' : '连接失败' }}
          </el-tag>
        </template>
        <template #action="{ row }">
          <el-button link type="primary" @click="ping(row)">测试</el-button>
          <el-button link type="primary" @click="reapply(row)">重算加价</el-button>
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
          <el-button
            link
            type="primary"
            @click="toggleStatus(row)"
          >
            {{ row.status === 'active' ? '停用' : '启用' }}
          </el-button>
          <el-button link type="danger" @click="remove(row)">删除</el-button>
        </template>
      </ele-pro-table>
    </ele-card>

    <el-dialog
      v-model="dialogVisible"
      :title="editId ? '编辑连接' : '新增连接'"
      width="680px"
      destroy-on-close
    >
      <el-form label-width="130px" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="连接名称" required>
              <el-input v-model.trim="form.name" placeholder="如：上游A站" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="协议">
              <el-input v-model.trim="form.protocol" placeholder="dujiao-next" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="站点地址" required>
              <el-input
                v-model.trim="form.baseUrl"
                placeholder="https://upstream.example.com"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="API Key" required>
              <el-input v-model.trim="form.apiKey" placeholder="对方发放的 API Key" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="editId ? 'API Secret（留空不改）' : 'API Secret'" required>
              <el-input
                v-model.trim="form.apiSecret"
                type="password"
                show-password
                placeholder="对方发放的 API Secret"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="回调地址">
              <el-input
                v-model.trim="form.callbackUrl"
                placeholder="留空使用系统配置的公网 API 地址 + /api/v1/upstream/callback"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="汇率">
              <el-input-number
                v-model="form.exchangeRate"
                :min="0.000001"
                :precision="6"
                :controls="false"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="默认加价%">
              <el-input-number
                v-model="form.priceMarkupPercent"
                :min="0"
                :precision="2"
                :controls="false"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="取整方式">
              <el-select v-model="form.priceRoundingMode" class="ele-fluid">
                <el-option
                  v-for="item in roundingModeOptions"
                  :key="item.value"
                  :value="item.value"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="最大重试次数">
              <el-input-number
                v-model="form.retryMax"
                :min="0"
                :controls="false"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="重试间隔(秒)">
              <el-input
                v-model.trim="form.retryIntervals"
                placeholder="[30,60,300]"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="自动同步价格">
              <el-switch
                v-model="form.autoSyncPrice"
                :active-value="1"
                :inactive-value="0"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="分类加价(JSON)">
              <el-input
                v-model="form.categoryMarkups"
                type="textarea"
                :rows="3"
                placeholder='{"上游分类ID": 加价百分比}，如 {"12": 10, "15": 5}'
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="save">
          保存
        </el-button>
      </template>
    </el-dialog>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    addConnection,
    pageConnections,
    pingConnection,
    reapplyMarkup,
    removeConnection,
    updateConnection,
    updateConnectionStatus
  } from '@/api/integration';
  import type {
    SiteConnection,
    SiteConnectionParam
  } from '@/api/integration/model';
  import {
    connectionStatusMap,
    formatDateTime,
    formatMoney,
    roundingModeMap,
    roundingModeOptions
  } from '../utils';

  defineOptions({ name: 'IntegrationConnection' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const where = reactive<SiteConnectionParam>({
    keyword: '',
    status: void 0
  });
  const dialogVisible = ref(false);
  const saving = ref(false);
  const editId = ref<number | undefined>(void 0);

  const emptyForm = (): SiteConnection => ({
    name: '',
    baseUrl: '',
    apiKey: '',
    apiSecret: '',
    protocol: 'dujiao-next',
    callbackUrl: '',
    retryMax: 5,
    retryIntervals: '[30,60,300]',
    exchangeRate: 1,
    priceMarkupPercent: 0,
    priceRoundingMode: 'none',
    categoryMarkups: '',
    autoSyncPrice: 0
  });
  const form = reactive<SiteConnection>(emptyForm());

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'name', label: '连接', minWidth: 220, slot: 'name' },
    { prop: 'apiKey', label: 'API Key', width: 180, slot: 'apiKey' },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'productCount',
      label: '已映射',
      width: 90,
      align: 'center'
    },
    { prop: 'pricing', label: '定价', width: 200, slot: 'pricing' },
    { prop: 'lastPingAt', label: '最近测试', width: 190, slot: 'lastPing' },
    {
      columnKey: 'action',
      label: '操作',
      width: 310,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageConnections({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload({ page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.status = void 0;
    search();
  };

  const maskKey = (value?: string) => {
    if (!value) {
      return '-';
    }
    return value.length <= 12
      ? value
      : value.slice(0, 8) + '****' + value.slice(-4);
  };

  const openAdd = () => {
    editId.value = void 0;
    Object.assign(form, emptyForm());
    dialogVisible.value = true;
  };

  const openEdit = (row: SiteConnection) => {
    editId.value = row.id;
    Object.assign(form, emptyForm(), {
      ...row,
      apiSecret: '',
      categoryMarkups:
        typeof row.categoryMarkups === 'string'
          ? row.categoryMarkups
          : row.categoryMarkups
            ? JSON.stringify(row.categoryMarkups)
            : ''
    });
    dialogVisible.value = true;
  };

  const save = async () => {
    if (!form.name?.trim() || !form.baseUrl?.trim() || !form.apiKey?.trim()) {
      EleMessage.error({ message: '请填写连接名称、站点地址和 API Key', plain: true });
      return;
    }
    if (!editId.value && !form.apiSecret?.trim()) {
      EleMessage.error({ message: '请填写 API Secret', plain: true });
      return;
    }
    let categoryMarkups: Record<string, number> | undefined;
    if (form.categoryMarkups && String(form.categoryMarkups).trim() !== '') {
      try {
        categoryMarkups = JSON.parse(String(form.categoryMarkups));
      } catch {
        EleMessage.error({ message: '分类加价 JSON 格式不正确', plain: true });
        return;
      }
    }
    const payload = {
      name: form.name,
      baseUrl: form.baseUrl,
      apiKey: form.apiKey,
      apiSecret: form.apiSecret || undefined,
      protocol: form.protocol || 'dujiao-next',
      callbackUrl: form.callbackUrl || '',
      retryMax: form.retryMax || 5,
      retryIntervals: form.retryIntervals || '[30,60,300]',
      exchangeRate: form.exchangeRate || 1,
      priceMarkupPercent: form.priceMarkupPercent || 0,
      priceRoundingMode: form.priceRoundingMode || 'none',
      // Always send an object so clearing the textarea also clears the stored
      // markups (the backend ignores a missing field).
      categoryMarkups: categoryMarkups ?? {},
      autoSyncPrice: form.autoSyncPrice ? 1 : 0
    };
    saving.value = true;
    try {
      if (editId.value) {
        await updateConnection(editId.value, payload as SiteConnection);
      } else {
        await addConnection(payload as SiteConnection);
      }
      EleMessage.success({ message: '保存成功', plain: true });
      dialogVisible.value = false;
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      saving.value = false;
    }
  };

  const ping = async (row: SiteConnection) => {
    try {
      const result = await pingConnection(row.id as number);
      EleMessage.success({
        message: result.message || '连接成功',
        plain: true
      });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
      search();
    }
  };

  const reapply = (row: SiteConnection) => {
    ElMessageBox.confirm(
      '将按当前汇率、加价比例和取整方式重新计算该连接下所有已映射商品的售价。确定继续？',
      '重算加价',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const result = await reapplyMarkup(row.id as number);
          EleMessage.success({
            message: `已更新 ${result?.updated ?? 0} 个商品`,
            plain: true
          });
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };

  const toggleStatus = async (row: SiteConnection) => {
    const next = row.status === 'active' ? 'disabled' : 'active';
    try {
      const message = await updateConnectionStatus(row.id as number, next);
      EleMessage.success({ message: message || '操作成功', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const remove = (row: SiteConnection) => {
    ElMessageBox.confirm(
      '删除后不可恢复，且该连接下不能存在商品映射。确定删除？',
      '删除连接',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const message = await removeConnection(row.id as number);
          EleMessage.success({ message: message || '删除成功', plain: true });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };
</script>
