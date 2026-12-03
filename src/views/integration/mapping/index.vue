<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="连接">
              <el-select
                v-model="where.connectionId"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="item in connections"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="商品名称 / 上游商品ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="映射状态">
              <el-select
                v-model="where.isActive"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option :value="1" label="已启用" />
                <el-option :value="0" label="已停用" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="上游状态">
              <el-select
                v-model="where.upstreamStatus"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="(item, key) in mappingStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="24" :sm="24" :xs="24">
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
      <div
        style="
          margin-bottom: 12px;
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        "
      >
        <el-button type="primary" @click="openImport">导入上游商品</el-button>
        <el-button
          :disabled="selectedMappings.length === 0"
          @click="batchSync"
        >
          批量同步
        </el-button>
        <el-button
          :disabled="selectedMappings.length === 0"
          @click="batchStatus(true)"
        >
          批量上架
        </el-button>
        <el-button
          :disabled="selectedMappings.length === 0"
          @click="batchStatus(false)"
        >
          批量下架
        </el-button>
        <el-button
          type="danger"
          plain
          :disabled="selectedMappings.length === 0"
          @click="batchRemove"
        >
          批量删除
        </el-button>
        <span style="color: #999">已选 {{ selectedMappings.length }} 项</span>
      </div>
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="integrationMappingTable"
        @selection-change="onMappingSelectionChange"
      >
        <template #product="{ row }">
          <div>{{ row.localProductName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            本地商品 #{{ row.localProductId }} · {{ row.localClassifyName || '未分类' }}
          </div>
        </template>
        <template #connection="{ row }">
          <div>{{ row.connectionName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            上游商品 #{{ row.upstreamProductId }} / 分类
            {{ row.upstreamCategoryId || '-' }}
          </div>
        </template>
        <template #status="{ row }">
          <el-tag
            v-if="row.isActive === 0"
            size="small"
            type="info"
            :disable-transitions="true"
          >
            已停用
          </el-tag>
          <el-tag
            v-else-if="row.upstreamStatus !== 'active'"
            size="small"
            type="danger"
            :disable-transitions="true"
          >
            {{
              mappingStatusMap[row.upstreamStatus]?.label ||
              row.upstreamStatus
            }}
          </el-tag>
          <el-tag
            v-else-if="row.localProductStatus === 0"
            size="small"
            type="warning"
            :disable-transitions="true"
          >
            本地待上架
          </el-tag>
          <el-tag
            v-else
            size="small"
            type="success"
            :disable-transitions="true"
          >
            正常
          </el-tag>
        </template>
        <template #price="{ row }">
          <div>售价 {{ formatMoney(row.localProductPrice) }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.skuCount || 0 }} 个规格
          </div>
        </template>
        <template #lastSyncedAt="{ row }">
          {{ formatDateTime(row.lastSyncedAt) }}
        </template>
        <template #action="{ row }">
          <el-button link type="primary" @click="sync(row)">同步</el-button>
          <el-button link type="primary" @click="toggle(row)">
            {{ isListed(row) ? '下架' : '上架' }}
          </el-button>
          <el-button link type="danger" @click="remove(row)">删除</el-button>
        </template>
      </ele-pro-table>
    </ele-card>

    <el-dialog
      v-model="importVisible"
      title="导入上游商品"
      width="1100px"
      destroy-on-close
    >
      <el-form label-width="100px" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="上游连接" required>
              <el-select
                v-model="importForm.connectionId"
                placeholder="请选择"
                class="ele-fluid"
                @change="onImportConnectionChange"
              >
                <el-option
                  v-for="item in connections"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="本地分类">
              <el-select
                v-model="importForm.localClassifyId"
                placeholder="自动创建"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="item in classifies"
                  :key="item.classifyId"
                  :value="item.classifyId"
                  :label="item.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="上游分类">
              <el-select
                v-model="importForm.categoryId"
                placeholder="全部"
                clearable
                class="ele-fluid"
                @change="reloadUpstream"
              >
                <el-option
                  v-for="item in upstreamCategories"
                  :key="item.id"
                  :value="item.id"
                  :label="localizedText(item.name)"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="24" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="importForm.keyword"
                placeholder="上游商品名称"
                clearable
                @keyup.enter="reloadUpstream"
              >
                <template #append>
                  <el-button @click="reloadUpstream">搜索</el-button>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="24">
            <el-form-item label-width="100px">
              <el-checkbox v-model="importForm.autoCreateClassify">
                未选择本地分类时自动创建
              </el-checkbox>
              <el-checkbox
                v-model="importForm.includeInactive"
                @change="reloadUpstream"
              >
                包含下架商品
              </el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div style="margin-bottom: 8px; display: flex; gap: 8px">
        <el-button
          type="primary"
          :disabled="selectedUpstream.length === 0"
          :loading="importing"
          @click="importSelected"
        >
          导入选中（{{ selectedUpstream.length }}）
        </el-button>
        <el-button
          v-if="importForm.categoryId"
          :loading="importing"
          @click="importCategory"
        >
          导入该上游分类全部商品
        </el-button>
        <span style="color: #999; line-height: 32px">
          共 {{ upstreamTotal }} 个上游商品
        </span>
      </div>
      <el-table
        v-loading="upstreamLoading"
        :data="upstreamProducts"
        height="420"
        @selection-change="onSelectionChange"
      >
        <el-table-column type="selection" width="48" :selectable="isSelectable" />
        <el-table-column label="上游商品" min-width="260">
          <template #default="{ row }">
            <div>{{ localizedText(row.title) }}</div>
            <div style="color: #999; font-size: 12px">
              #{{ row.id }} · {{ row.skus?.length || 0 }} 个SKU
            </div>
          </template>
        </el-table-column>
        <el-table-column label="价格" width="120">
          <template #default="{ row }">
            {{ formatMoney(row.price_amount) }} {{ row.currency }}
          </template>
        </el-table-column>
        <el-table-column label="分类" width="100" align="center">
          <template #default="{ row }">{{ row.category_id || '-' }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row.mapped"
              size="small"
              type="info"
              :disable-transitions="true"
            >
              已导入
            </el-tag>
            <el-tag
              v-else-if="row.is_active"
              size="small"
              type="success"
              :disable-transitions="true"
            >
              在售
            </el-tag>
            <el-tag
              v-else
              size="small"
              type="danger"
              :disable-transitions="true"
            >
              已下架
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="90" align="center">
          <template #default="{ row }">
            <el-button
              link
              type="primary"
              :disabled="row.mapped || !row.is_active"
              @click="importOne(row)"
            >
              导入
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 12px; text-align: right">
        <el-pagination
          v-model:current-page="upstreamPage"
          :page-size="upstreamPageSize"
          :total="upstreamTotal"
          layout="prev, pager, next"
          background
          small
          @current-change="loadUpstream"
        />
      </div>
    </el-dialog>
  </ele-page>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    batchImportByCategory,
    batchImportMappings,
    batchRemoveMappings,
    batchSyncMappings,
    batchUpdateMappingStatus,
    importMapping,
    listUpstreamCategories,
    listUpstreamProducts,
    pageConnections,
    pageMappings,
    removeMapping,
    syncMapping,
    updateMappingStatus
  } from '@/api/integration';
  import type {
    ProductMapping,
    ProductMappingParam,
    SiteConnection,
    UpstreamCategory,
    UpstreamProduct
  } from '@/api/integration/model';
  import { listClassifys } from '@/api/product/classify';
  import type { Classify } from '@/api/product/classify/model';
  import {
    formatDateTime,
    formatMoney,
    localizedText,
    mappingStatusMap
  } from '../utils';

  defineOptions({ name: 'IntegrationMapping' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const where = reactive<ProductMappingParam>({
    connectionId: void 0,
    keyword: '',
    isActive: void 0,
    upstreamStatus: void 0
  });
  const connections = ref<SiteConnection[]>([]);
  const classifies = ref<Classify[]>([]);
  const selectedMappings = ref<ProductMapping[]>([]);

  const importVisible = ref(false);
  const importing = ref(false);
  const upstreamLoading = ref(false);
  const upstreamProducts = ref<UpstreamProduct[]>([]);
  const upstreamCategories = ref<UpstreamCategory[]>([]);
  const upstreamTotal = ref(0);
  const upstreamPage = ref(1);
  const upstreamPageSize = 20;
  const selectedUpstream = ref<UpstreamProduct[]>([]);

  const importForm = reactive<{
    connectionId?: number;
    localClassifyId?: number;
    categoryId?: number;
    keyword: string;
    autoCreateClassify: boolean;
    includeInactive: boolean;
  }>({
    connectionId: void 0,
    localClassifyId: void 0,
    categoryId: void 0,
    keyword: '',
    autoCreateClassify: true,
    includeInactive: false
  });

  const columns = ref<Columns>([
    { type: 'selection', columnKey: 'selection', width: 48, align: 'center' },
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'localProductName', label: '本地商品', minWidth: 240, slot: 'product' },
    {
      prop: 'connectionName',
      label: '上游来源',
      minWidth: 220,
      slot: 'connection'
    },
    { prop: 'isActive', label: '状态', width: 110, align: 'center', slot: 'status' },
    { prop: 'localProductPrice', label: '价格/规格', width: 140, slot: 'price' },
    {
      prop: 'lastSyncedAt',
      label: '最近同步',
      width: 170,
      slot: 'lastSyncedAt'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 170,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageMappings({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload({ page: 1 });
  };

  const onMappingSelectionChange = (rows: ProductMapping[]) => {
    selectedMappings.value = rows;
  };

  const selectedIDs = () =>
    selectedMappings.value
      .map((row) => row.id)
      .filter((id): id is number => typeof id === 'number');

  const batchSync = async () => {
    const ids = selectedIDs();
    if (ids.length === 0) {
      return;
    }
    try {
      const result: any = await batchSyncMappings(ids);
      EleMessage.success({
        message: `同步完成：成功 ${result?.success ?? '-'} 个，失败 ${
          result?.failed?.length || 0
        } 个`,
        plain: true
      });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const batchStatus = async (active: boolean) => {
    const ids = selectedIDs();
    if (ids.length === 0) {
      return;
    }
    try {
      await ElMessageBox.confirm(
        active
          ? '将选中映射对应的本地商品上架（上游下架或规格缺失的会失败）。确定继续？'
          : '将选中映射对应的本地商品下架。确定继续？',
        active ? '批量上架' : '批量下架',
        { type: 'warning' }
      );
    } catch {
      return;
    }
    try {
      const result: any = await batchUpdateMappingStatus(ids, active);
      const failed = result?.failed?.length || 0;
      EleMessage.success({
        message: failed > 0 ? `操作完成，${failed} 个失败` : '操作成功',
        plain: true
      });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const batchRemove = () => {
    const ids = selectedIDs();
    if (ids.length === 0) {
      return;
    }
    ElMessageBox.confirm(
      '批量删除会同时下架对应的本地商品，存在进行中的采购单时对应映射会删除失败。确定继续？',
      '批量删除映射',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const result: any = await batchRemoveMappings(ids);
          const failed = result?.failed?.length || 0;
          EleMessage.success({
            message: failed > 0 ? `删除完成，${failed} 个失败` : '删除成功',
            plain: true
          });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };

  const reset = () => {
    where.connectionId = void 0;
    where.keyword = '';
    where.isActive = void 0;
    where.upstreamStatus = void 0;
    search();
  };

  const loadOptions = async () => {
    try {
      const [page, list] = await Promise.all([
        pageConnections({ page: 1, limit: 100 }),
        listClassifys({ status: 1 })
      ]);
      connections.value = page.list;
      classifies.value = list;
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const openImport = () => {
    importVisible.value = true;
    upstreamProducts.value = [];
    upstreamCategories.value = [];
    upstreamTotal.value = 0;
    selectedUpstream.value = [];
    importForm.categoryId = void 0;
    importForm.keyword = '';
    if (!importForm.connectionId && connections.value.length > 0) {
      importForm.connectionId = connections.value[0].id;
      onImportConnectionChange();
    } else if (importForm.connectionId) {
      onImportConnectionChange();
    }
  };

  const onImportConnectionChange = async () => {
    importForm.categoryId = void 0;
    upstreamCategories.value = [];
    upstreamProducts.value = [];
    upstreamTotal.value = 0;
    upstreamPage.value = 1;
    if (!importForm.connectionId) {
      return;
    }
    try {
      const result = await listUpstreamCategories(importForm.connectionId);
      upstreamCategories.value = result.categories || [];
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
    loadUpstream();
  };

  const reloadUpstream = () => {
    upstreamPage.value = 1;
    loadUpstream();
  };

  const loadUpstream = async () => {
    if (!importForm.connectionId) {
      EleMessage.warning({ message: '请先选择上游连接', plain: true });
      return;
    }
    upstreamLoading.value = true;
    try {
      const result = await listUpstreamProducts({
        connectionId: importForm.connectionId,
        page: upstreamPage.value,
        pageSize: upstreamPageSize,
        categoryId: importForm.categoryId,
        keyword: importForm.keyword,
        includeInactive: importForm.includeInactive
      });
      upstreamProducts.value = result.list || [];
      upstreamTotal.value = result.total || 0;
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      upstreamLoading.value = false;
    }
  };

  const isSelectable = (row: UpstreamProduct) =>
    !row.mapped && !!row.is_active;

  const onSelectionChange = (rows: UpstreamProduct[]) => {
    selectedUpstream.value = rows.filter(isSelectable);
  };

  const importPayload = () => ({
    connectionId: importForm.connectionId as number,
    localClassifyId: importForm.localClassifyId || void 0,
    autoCreateClassify: importForm.autoCreateClassify
  });

  const importOne = async (row: UpstreamProduct) => {
    if (!importForm.connectionId) {
      return;
    }
    importing.value = true;
    try {
      await importMapping({
        ...importPayload(),
        upstreamProductId: row.id
      });
      EleMessage.success({ message: '导入成功', plain: true });
      row.mapped = true;
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      importing.value = false;
    }
  };

  const importSelected = async () => {
    if (!importForm.connectionId || selectedUpstream.value.length === 0) {
      return;
    }
    importing.value = true;
    try {
      const result: any = await batchImportMappings({
        ...importPayload(),
        upstreamProductIds: selectedUpstream.value.map((item) => item.id)
      });
      const failed = result?.failed?.length || 0;
      EleMessage.success({
        message: `导入完成：成功 ${result?.success ?? '-'} 个，失败 ${failed} 个`,
        plain: true
      });
      loadUpstream();
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      importing.value = false;
    }
  };

  const importCategory = async () => {
    if (!importForm.connectionId || !importForm.categoryId) {
      return;
    }
    try {
      await ElMessageBox.confirm(
        '将导入该上游分类下的全部在售商品，可能需要较长时间。确定继续？',
        '按分类导入',
        { type: 'warning' }
      );
    } catch {
      return;
    }
    importing.value = true;
    try {
      const result: any = await batchImportByCategory({
        ...importPayload(),
        upstreamCategoryId: importForm.categoryId
      });
      const failed = result?.failed?.length || 0;
      EleMessage.success({
        message: `导入完成：成功 ${result?.success ?? '-'} 个，跳过 ${
          result?.skipped ?? 0
        } 个，失败 ${failed} 个`,
        plain: true
      });
      loadUpstream();
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      importing.value = false;
    }
  };

  const sync = async (row: ProductMapping) => {
    try {
      await syncMapping(row.id as number);
      EleMessage.success({ message: '同步成功', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const isListed = (row: ProductMapping) =>
    row.isActive === 1 && row.localProductStatus === 1;

  const toggle = async (row: ProductMapping) => {
    try {
      const message = await updateMappingStatus(
        row.id as number,
        !isListed(row)
      );
      EleMessage.success({ message: message || '操作成功', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const remove = (row: ProductMapping) => {
    ElMessageBox.confirm(
      '删除映射会同时下架本地商品，且存在进行中的采购单时不允许删除。确定删除？',
      '删除映射',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const message = await removeMapping(row.id as number);
          EleMessage.success({ message: message || '删除成功', plain: true });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };

  onMounted(loadOptions);
</script>
