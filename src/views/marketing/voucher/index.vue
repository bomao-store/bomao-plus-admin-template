<template>
  <ele-page hide-footer flex-table="auto">
    <ticketing-stock-search
      :where="defaultWhere"
      @search="(where) => reload(where, 1)"
    />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :where="defaultWhere"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :highlight-current-row="true"
        cache-key="MarketingVoucherTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '新增兑换码',
                onClick: () => openEdit()
              },
              { preset: 'del', onClick: () => remove() }
            ]"
          />
        </template>
        <template #voucherType="{ row }">
          <span v-if="row.voucherType === 0">兑换会员</span>
          <span v-else-if="row.voucherType === 1">充值余额</span>
        </template>
        <template #quota="{ row }">
          <span v-if="row.voucherType === 0">{{ row.comboName }}/会员</span>
          <span v-else-if="row.voucherType === 1">{{ row.money }} 元</span>
        </template>
        <template #status="{ row }">
          <el-tag
            v-if="row.status == 0"
            size="small"
            type="danger"
            :disable-transitions="true"
          >
            关闭卡券
          </el-tag>
          <el-tag
            v-else-if="row.status == 1"
            size="small"
            type="success"
            :disable-transitions="true"
          >
            等待使用
          </el-tag>
          <el-tag
            v-else-if="row.status == 2"
            size="small"
            type="primary"
            :disable-transitions="true"
          >
            已被使用
          </el-tag>
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              { preset: 'edit', onClick: () => openEdit(row) },
              { preset: 'del', onClick: () => remove(row) }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref, unref } from 'vue';
  import { useRouter } from 'vue-router';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import TicketingStockSearch from './components/ticketing-stock-search.vue';
  import {
    pageVouchers,
    removeVoucher,
    removeVouchers
  } from '@/api/marketing/voucher';
  import type { Voucher, VoucherParam } from '@/api/marketing/voucher/model';

  defineOptions({ name: 'MarketingVoucher' });

  const { currentRoute } = useRouter();
  const { query } = unref(currentRoute);
  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 默认搜索条件 */
  const defaultWhere = reactive<VoucherParam & { vehicleId?: number }>({
    id: query.id as unknown as number,
    vehicleId: query.vehicleId as unknown as number
  });

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      showOverflowTooltip: false
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'voucherType',
      label: '兑换类型',
      width: 100,
      align: 'center',
      slot: 'voucherType',
      formatter: (row) => (row.voucherType === 0 ? '兑换会员' : '充值余额')
    },
    {
      prop: 'quota',
      label: '兑换对象',
      width: 120,
      align: 'center',
      slot: 'quota'
    },
    {
      prop: 'content',
      label: '兑换码',
      minWidth: 250,
      align: 'center'
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      sortable: 'custom',
      width: 180,
      align: 'center',
      formatter: (row) =>
        row.createTime
          ? dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss')
          : ''
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 140,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Voucher[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageVouchers({
      ...defaultWhere,
      ...where,
      ...orders,
      ...pages
    });
  };

  /** 搜索 */
  const reload = (where?: VoucherParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Voucher) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/marketing-voucher-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: Voucher) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      `确定要删除“${rows.map((d) => d.content).join(', ')}”吗?`,
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request = row
          ? removeVoucher(row.id)
          : removeVouchers(rows.map((d) => d.id));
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
