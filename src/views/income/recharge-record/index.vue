<template>
  <ele-page hide-footer flex-table="auto">
    <recharge-search @search="(where) => reload(where, 1)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="rechargeId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200, 500] }"
        cache-key="IncomeRechargeRecordTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              { preset: 'del', title: '删除', onClick: () => removeBatch() },
              {
                title: '清理未付款',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => clearUnpaid()
              }
            ]"
          />
        </template>
        <template #status="{ row }">
          <el-tag :type="statusType(row.status)" :disable-transitions="true">
            {{ statusText(row.status) }}
          </el-tag>
        </template>
        <template #paymentType="{ row }">
          <span :style="{ color: getPayment(row.paymentType)?.color }">
            {{ getPayment(row.paymentType)?.name }}
          </span>
        </template>
        <template #remark="{ row }">
          <el-link
            v-if="row.remark"
            type="primary"
            underline="never"
            @click="openRemark(row)"
          >
            {{ row.remark }}
          </el-link>
          <el-link
            v-else
            type="primary"
            underline="never"
            @click="openRemark(row)"
          >
            编辑备注
          </el-link>
        </template>
        <template #createTime="{ row }">
          {{
            row.createTime
              ? dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss')
              : ''
          }}
        </template>
        <template #action="{ row }">
          <btn-items
            type="link"
            :items="[
              {
                preset: 'del',
                onClick: () => confirmRemove(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import { DeleteOutlined } from '@/components/icons';
  import RechargeSearch from './components/search.vue';
  import {
    clearRechargeRecords,
    pageRechargeRecords,
    removeRechargeRecord,
    removeRechargeRecords
  } from '@/api/income/recharge-record';
  import type {
    RechargeRecord,
    RechargeRecordParam
  } from '@/api/income/recharge-record/model';

  defineOptions({ name: 'MemberRechargeRecord' });

  type StatusTagType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 支付方式名称和颜色 */
  const paymentMap: Record<string, { name: string; color: string }> = {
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
  const getPayment = (type?: string) => {
    return type ? paymentMap[type] : void 0;
  };

  /** 支付状态文本 */
  const statusText = (status?: number) => {
    switch (status) {
      case 0:
        return '未付款';
      case 1:
        return '已付款';
      case 3:
        return '已退款';
      case 4:
        return '已入账';
      default:
        return '';
    }
  };

  /** 支付状态标签类型 */
  const statusType = (status?: number): StatusTagType => {
    switch (status) {
      case 0:
        return 'danger';
      case 1:
        return 'success';
      case 3:
        return 'primary';
      case 4:
        return 'info';
      default:
        return 'info';
    }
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
      minWidth: 170
    },
    {
      prop: 'rechargeId',
      label: '订单ID',
      width: 180,
      align: 'center'
    },
    {
      prop: 'name',
      label: '充值名称',
      width: 120
    },
    {
      prop: 'totalAmount',
      label: '充值金额',
      width: 100,
      align: 'center',
      sortable: 'custom'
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
      width: 100,
      align: 'center',
      slot: 'paymentType'
    },
    {
      prop: 'serialNumber',
      label: '流水号',
      width: 200,
      align: 'center'
    },
    {
      prop: 'remark',
      label: '备注',
      width: 120,
      align: 'center',
      slot: 'remark'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 180,
      align: 'center',
      sortable: 'custom',
      slot: 'createTime'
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
  const selections = ref<RechargeRecord[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageRechargeRecords({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: RechargeRecordParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开备注弹窗 */
  const openRemark = (row: RechargeRecord) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/recharge-remark.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除单个 */
  const confirmRemove = (row: RechargeRecord) => {
    ElMessageBox.confirm('确定要删除此记录吗？', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeRechargeRecord(row.rechargeId)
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

  /** 批量删除 */
  const removeBatch = () => {
    if (!selections.value.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm('确定要删除选中的用户吗?', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeRechargeRecords(selections.value.map((d) => d.rechargeId))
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
        clearRechargeRecords()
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
