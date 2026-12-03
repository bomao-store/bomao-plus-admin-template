<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="7" :md="10" :sm="14" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="会员邮箱 / 昵称 / 分销商ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="账户状态">
              <el-select v-model="where.status" placeholder="全部" clearable class="ele-fluid">
                <el-option
                  v-for="(item, key) in balanceStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="8" :md="12" :sm="24" :xs="24">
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
        cache-key="resellerBalanceTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '分销商 #' + row.resellerId }}
          </div>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="balanceStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ balanceStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #available="{ row }">
          <span style="font-weight: 600; color: #67c23a">
            {{ formatMoney(row.availableAmount) }}
          </span>
        </template>
        <template #locked="{ row }">
          {{ formatMoney(row.lockedAmount) }}
        </template>
        <template #negative="{ row }">
          <span :style="{ color: Number(row.negativeAmount) > 0 ? '#f56c6c' : '' }">
            {{ formatMoney(row.negativeAmount) }}
          </span>
        </template>
        <template #riskNote="{ row }">
          {{ row.riskNote || '-' }}
        </template>
        <template #updateTime="{ row }">
          {{ formatDateTime(row.updateTime) }}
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
  import { pageResellerBalances } from '@/api/reseller';
  import type { ResellerBalanceParam } from '@/api/reseller/model';
  import {
    balanceStatusMap,
    formatDateTime,
    formatMoney
  } from '../utils';

  defineOptions({ name: 'ResellerBalance' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerBalanceParam>({
    keyword: '',
    status: void 0
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'memberEmail', label: '分销商', minWidth: 180, slot: 'member' },
    {
      prop: 'status',
      label: '账户状态',
      width: 110,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'availableAmount',
      label: '可用余额',
      width: 120,
      align: 'right',
      sortable: 'custom',
      slot: 'available'
    },
    {
      prop: 'lockedAmount',
      label: '锁定余额',
      width: 120,
      align: 'right',
      slot: 'locked'
    },
    {
      prop: 'negativeAmount',
      label: '负余额',
      width: 110,
      align: 'right',
      slot: 'negative'
    },
    { prop: 'riskNote', label: '风控备注', minWidth: 140, slot: 'riskNote' },
    {
      prop: 'updateTime',
      label: '更新时间',
      width: 170,
      sortable: 'custom',
      slot: 'updateTime'
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageResellerBalances({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.status = void 0;
    search();
  };
</script>
