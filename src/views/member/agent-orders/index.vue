<template>
  <ele-page hide-footer flex-table="auto">
    <search :where="defaultWhere" @search="reload" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="agentOrderId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :where="defaultWhere"
        cache-key="proMemberAgentOrdersTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              { preset: 'del', onClick: () => remove() },
              {
                preset: 'del',
                title: '清理未付款',
                onClick: () => clearUnpaid()
              }
            ]"
          />
        </template>
        <template #status="{ row }">
          <el-tag v-if="row.status == 0" size="small" type="danger">
            未付款
          </el-tag>
          <el-tag v-if="row.status == 1" size="small" type="success">
            已付款
          </el-tag>
        </template>
        <template #paymentType="{ row }">
          <span :style="{ color: getPaymentType(row.paymentType)?.color }">
            {{ getPaymentType(row.paymentType)?.name }}
          </span>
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
    clearAgentOrders,
    pageAgentOrders,
    removeAgentOrders,
    removeAgentOrderss
  } from '@/api/member/agent-orders';
  import type {
    AgentOrders,
    AgentOrdersParam
  } from '@/api/member/agent-orders/model';

  defineOptions({ name: 'MemberAgentOrders' });

  /** 支付方式信息 */
  interface PaymentTypeInfo {
    name: string;
    color: string;
  }

  /** 支付方式映射 */
  const paymentTypeMap: Record<string, PaymentTypeInfo> = {
    balance: { name: '余额', color: '#ffbd27' },
    xunhu_wxpay: { name: '微信', color: '#1fbe1f' },
    xunhu_alipay: { name: '支付宝', color: '#02A8F1' },
    epusdt: { name: 'USDT', color: '#27a17b' },
    alipay: { name: '支付宝', color: '#02A8F1' },
    alipay_pc: { name: '支付宝', color: '#02A8F1' },
    epay_alipay: { name: '支付宝', color: '#02A8F1' },
    epay_wxpay: { name: '微信', color: '#1fbe1f' },
    epay_qqpay: { name: 'QQ钱包', color: '#4390ff' },
    cryptomus: { name: 'USDT', color: '#27a17b' },
    cryptomus_trx: { name: 'TRX', color: '#ca2732' },
    cryptomus_eth: { name: 'TEH', color: '#3e5bf2' },
    cryptomus_bnb: { name: 'BNB', color: '#1296db' },
    cryptomus_doge: { name: 'DOGE', color: '#db8304' },
    cryptomus_ltc: { name: 'LTC', color: '#3954de' },
    tokenpay_usdt: { name: 'USDT', color: '#27a17b' },
    tokenpay_trx: { name: 'TRX', color: 'rgb(216 8 22)' }
  };

  /** 获取支付方式名称和颜色 */
  const getPaymentType = (type?: string) => {
    return type ? paymentTypeMap[type] : void 0;
  };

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
      label: '下单用户',
      width: 170
    },
    {
      prop: 'agentOrderId',
      label: '订单ID',
      width: 180,
      align: 'center'
    },
    {
      prop: 'packageName',
      label: '套餐名称',
      width: 120,
      align: 'center'
    },
    {
      prop: 'totalAmount',
      label: '付款金额',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.totalAmount)
    },
    {
      prop: 'status',
      label: '支付状态',
      width: 90,
      align: 'center',
      sortable: 'custom',
      slot: 'status'
    },
    {
      prop: 'paymentType',
      label: '付款方式',
      width: 90,
      align: 'center',
      slot: 'paymentType'
    },
    {
      prop: 'serialNumber',
      label: '流水号',
      width: 170,
      align: 'center'
    },
    {
      prop: 'startTime',
      label: '开通时间',
      width: 180,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.startTime)
    },
    {
      prop: 'endTime',
      label: '结束时间',
      width: 180,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.endTime)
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
  const selections = ref<AgentOrders[]>([]);

  /** 默认搜索条件 */
  const defaultWhere = reactive<AgentOrdersParam>({
    email: ''
  });

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageAgentOrders({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: AgentOrdersParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 删除 */
  const remove = (row?: AgentOrders) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      row == null ? '确定要删除选中的订单吗?' : '确定要删除此记录吗？',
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
            ? removeAgentOrderss(rows.map((d) => d.agentOrderId))
            : removeAgentOrders(row.agentOrderId);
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

  /** 清理未付款 */
  const clearUnpaid = () => {
    ElMessageBox.confirm('确定要清理未付款记录吗?', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        clearAgentOrders()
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
