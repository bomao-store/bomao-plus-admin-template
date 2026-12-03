<template>
  <ele-page hide-footer flex-table="auto">
    <search :where="defaultWhere" @search="reload" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :where="defaultWhere"
        :pagination="{
          pageSizes: [10, 20, 30, 40, 50, 100, 200, 500]
        }"
        cache-key="proMemberRebateRecordTable"
      >
        <template #toolbar>
          <btn-items :items="[{ preset: 'del', onClick: () => remove() }]" />
        </template>
        <template #status="{ row }">
          <el-tag size="small" :type="row.status == 0 ? 'danger' : 'success'">
            {{ row.status == 0 ? '已退款' : '成功' }}
          </el-tag>
        </template>
        <template #action="{ row }">
          <btn-items
            type="link"
            :items="[
              {
                preset: 'del',
                title: '删除',
                onClick: () => remove(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import Search from './components/search.vue';
  import {
    pageRebateRecords,
    removeRebateRecord,
    removeRebateRecords
  } from '@/api/member/rebate-record';
  import type {
    RebateRecord,
    RebateRecordParam
  } from '@/api/member/rebate-record/model';

  defineOptions({ name: 'MemberRebateRecord' });

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 格式化金额 */
  const formatMoney = (value?: number | string | null) => {
    if (value == null || value === '') {
      return '';
    }
    const num = Number(value);
    return Number.isNaN(num) ? String(value) : num.toFixed(2);
  };

  /** 格式化时间 */
  const formatDateTime = (value?: string | number | Date | null) => {
    if (!value) {
      return '';
    }
    const date = dayjs(
      typeof value === 'number' && String(value).length === 10
        ? value * 1000
        : value
    );
    return date.isValid() ? date.format('YYYY-MM-DD HH:mm:ss') : String(value);
  };

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center'
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'superiorEmail',
      label: '邀请人',
      width: 170
    },
    {
      prop: 'lowerEmail',
      label: '下单者',
      width: 170
    },
    {
      prop: 'orderId',
      label: '订单ID',
      width: 160,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'money',
      label: '订单金额',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.money)
    },
    {
      prop: 'brokerage',
      label: '返利金额',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.brokerage)
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'status'
    },
    {
      prop: 'paymentTime',
      label: '返利时间',
      width: 180,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.paymentTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 100,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<RebateRecord[]>([]);

  /** 默认搜索条件 */
  const defaultWhere = reactive<RebateRecordParam>({
    superiorEmail: void 0,
    lowerEmail: void 0,
    orderId: void 0
  });

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageRebateRecords({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: RebateRecordParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 删除 */
  const remove = (row?: RebateRecord) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      row == null ? '确定要删除选中的记录吗?' : '确定要删除此记录吗？',
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request =
          row == null
            ? removeRebateRecords(rows.map((d) => d.id))
            : removeRebateRecord(row.id);
        request
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };
</script>
