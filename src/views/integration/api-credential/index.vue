<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="会员邮箱 / 昵称 / 凭证ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="审核状态">
              <el-select
                v-model="where.status"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="(item, key) in credentialStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="启用状态">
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
          <el-col :lg="8" :md="24" :sm="24" :xs="24">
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
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="integrationApiCredentialTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '会员 #' + row.memberId }}
          </div>
        </template>
        <template #apiKey="{ row }">
          <span style="font-family: monospace">{{ maskKey(row.apiKey) }}</span>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="credentialStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ credentialStatusMap[row.status]?.label || row.status }}
          </el-tag>
          <div
            v-if="row.rejectReason"
            style="color: #f56c6c; font-size: 12px; margin-top: 4px"
          >
            {{ row.rejectReason }}
          </div>
        </template>
        <template #active="{ row }">
          <el-switch
            v-if="row.status === 'approved'"
            :model-value="row.isActive === 1"
            @change="(value: any) => toggleActive(row, !!value)"
          />
          <span v-else style="color: #999">-</span>
        </template>
        <template #lastUsedAt="{ row }">
          {{ formatDateTime(row.lastUsedAt) }}
        </template>
        <template #createTime="{ row }">
          {{ formatDateTime(row.createTime) }}
        </template>
        <template #action="{ row }">
          <el-button
            v-if="row.status === 'pending_review'"
            link
            type="success"
            @click="approve(row)"
          >
            通过
          </el-button>
          <el-button
            v-if="row.status === 'pending_review'"
            link
            type="danger"
            @click="reject(row)"
          >
            拒绝
          </el-button>
          <el-button link type="danger" @click="remove(row)">删除</el-button>
        </template>
      </ele-pro-table>
    </ele-card>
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
    approveApiCredential,
    pageApiCredentials,
    rejectApiCredential,
    removeApiCredential,
    updateApiCredentialStatus
  } from '@/api/integration';
  import type {
    ApiCredential,
    ApiCredentialParam
  } from '@/api/integration/model';
  import { credentialStatusMap, formatDateTime } from '../utils';

  defineOptions({ name: 'IntegrationApiCredential' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const where = reactive<ApiCredentialParam>({
    keyword: '',
    status: void 0,
    isActive: void 0
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'memberEmail', label: '会员', minWidth: 200, slot: 'member' },
    { prop: 'apiKey', label: 'API Key', minWidth: 220, slot: 'apiKey' },
    {
      prop: 'status',
      label: '审核状态',
      width: 140,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'isActive',
      label: '启用',
      width: 90,
      align: 'center',
      slot: 'active'
    },
    {
      prop: 'lastUsedAt',
      label: '最近调用',
      width: 170,
      slot: 'lastUsedAt'
    },
    {
      prop: 'createTime',
      label: '申请时间',
      width: 170,
      slot: 'createTime'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 150,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageApiCredentials({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload({ page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.status = void 0;
    where.isActive = void 0;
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

  const approve = (row: ApiCredential) => {
    ElMessageBox.confirm(
      '通过后该会员即可使用其 API Key/Secret 调用开放接口并自动使用余额下单。确定通过？',
      '审核 API 凭证',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const message = await approveApiCredential(row.id as number);
          EleMessage.success({ message: message || '审核通过', plain: true });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };

  const reject = async (row: ApiCredential) => {
    try {
      const result = await ElMessageBox.prompt('请填写拒绝原因', '拒绝 API 凭证', {
        inputPlaceholder: '拒绝原因',
        inputValidator: (value) =>
          !value || !value.trim() ? '请填写拒绝原因' : true
      });
      const message = await rejectApiCredential(
        row.id as number,
        result.value.trim()
      );
      EleMessage.success({ message: message || '已拒绝', plain: true });
      search();
    } catch (e: any) {
      if (e !== 'cancel' && e !== 'close') {
        EleMessage.error({ message: e.message || String(e), plain: true });
      }
    }
  };

  const toggleActive = async (row: ApiCredential, value: boolean) => {
    try {
      const message = await updateApiCredentialStatus(row.id as number, value);
      EleMessage.success({ message: message || '操作成功', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const remove = (row: ApiCredential) => {
    ElMessageBox.confirm(
      '删除后该会员的 API Key/Secret 将立即失效，历史订单不受影响。确定删除？',
      '删除 API 凭证',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const message = await removeApiCredential(row.id as number);
          EleMessage.success({ message: message || '删除成功', plain: true });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };
</script>
