<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="会员邮箱 / 昵称 / 分销商ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="类型">
              <el-select v-model="where.type" placeholder="全部" clearable class="ele-fluid">
                <el-option
                  v-for="(label, key) in ledgerTypeMap"
                  :key="key"
                  :value="key"
                  :label="label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="状态">
              <el-select v-model="where.status" placeholder="全部" clearable class="ele-fluid">
                <el-option
                  v-for="(item, key) in ledgerStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="订单号">
              <el-input v-model.trim="where.orderId" placeholder="订单号" clearable />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="24" :sm="24" :xs="24">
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
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200] }"
        cache-key="resellerLedgerTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '分销商 #' + row.resellerId }}
          </div>
        </template>
        <template #type="{ row }">
          {{ ledgerTypeMap[row.type] || row.type }}
        </template>
        <template #amount="{ row }">
          <span :style="{ color: Number(row.amount) < 0 ? '#f56c6c' : '#67c23a', fontWeight: 600 }">
            {{ formatMoney(row.amount) }}
          </span>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="ledgerStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ ledgerStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #orderId="{ row }">
          <span>{{ row.orderId || '-' }}</span>
          <div v-if="row.domain" style="color: #999; font-size: 12px">
            {{ row.domain }}
          </div>
        </template>
        <template #availableAt="{ row }">
          {{ formatDateTime(row.availableAt) }}
        </template>
        <template #createTime="{ row }">
          {{ formatDateTime(row.createTime) }}
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import { pageResellerLedger } from '@/api/reseller';
  import type { ResellerLedgerParam } from '@/api/reseller/model';
  import {
    formatDateTime,
    formatMoney,
    ledgerStatusMap,
    ledgerTypeMap
  } from '../utils';

  defineOptions({ name: 'ResellerLedger' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerLedgerParam>({
    keyword: '',
    type: void 0,
    status: void 0,
    orderId: ''
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'memberEmail', label: '分销商', minWidth: 180, slot: 'member' },
    { prop: 'type', label: '类型', width: 110, slot: 'type' },
    { prop: 'amount', label: '金额', width: 110, align: 'right', slot: 'amount' },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    { prop: 'orderId', label: '订单', minWidth: 180, slot: 'orderId' },
    {
      prop: 'availableAt',
      label: '可提现时间',
      width: 170,
      sortable: 'custom',
      slot: 'availableAt'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 170,
      sortable: 'custom',
      slot: 'createTime'
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageResellerLedger({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.type = void 0;
    where.status = void 0;
    where.orderId = '';
    search();
  };
</script>
