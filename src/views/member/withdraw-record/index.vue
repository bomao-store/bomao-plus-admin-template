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
        cache-key="proMemberWithdrawRecordTable"
      >
        <template #toolbar>
          <btn-items :items="[{ preset: 'del', onClick: () => remove() }]" />
        </template>
        <template #status="{ row }">
          <el-tag v-if="row.status == 0" size="small" type="warning">
            等待提现
          </el-tag>
          <el-tag v-if="row.status == 1" size="small" type="success">
            完成提现
          </el-tag>
          <el-tag v-if="row.status == 2" size="small" type="danger">
            提现失败
          </el-tag>
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              {
                title: '完成提现',
                vIf: () => row.status != 2,
                onClick: () => finish(row)
              },
              {
                preset: 'del',
                title: '删除记录',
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
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import Search from './components/search.vue';
  import {
    pageWithdrawRecords,
    removeWithdrawRecord,
    removeWithdrawRecords
  } from '@/api/member/withdraw-record';
  import type {
    WithdrawRecord,
    WithdrawRecordParam
  } from '@/api/member/withdraw-record/model';

  defineOptions({ name: 'MemberWithdrawRecord' });

  const { openModal } = useModal();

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
      prop: 'memberEmail',
      label: '提现用户',
      width: 150
    },
    {
      prop: 'withdrawType',
      label: '提现类型',
      width: 90,
      align: 'center'
    },
    {
      prop: 'account',
      label: '提现账户',
      width: 150,
      align: 'center'
    },
    {
      prop: 'username',
      label: '支付宝姓名',
      width: 80
    },
    {
      prop: 'money',
      label: '提现金额',
      width: 80,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.money)
    },
    {
      prop: 'actualMoney',
      label: '实际到账',
      width: 80,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.actualMoney)
    },
    {
      prop: 'withdrawFee',
      label: '手续费',
      width: 80,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.withdrawFee)
    },
    {
      prop: 'status',
      label: '提现状态',
      width: 90,
      align: 'center',
      sortable: 'custom',
      slot: 'status'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 160,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.createTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 160,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<WithdrawRecord[]>([]);

  /** 默认搜索条件 */
  const defaultWhere = reactive<WithdrawRecordParam>({
    email: ''
  });

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageWithdrawRecords({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: WithdrawRecordParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 打开完成提现弹窗 */
  const finish = (row: WithdrawRecord) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/withdraw-finish.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: WithdrawRecord) => {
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
            ? removeWithdrawRecords(rows.map((d) => d.id))
            : removeWithdrawRecord(row.id);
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
