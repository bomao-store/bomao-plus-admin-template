<template>
  <ele-page hide-footer flex-table="auto">
    <orders-search @search="(where) => reload(where, 1)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="orderId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200, 500] }"
        cache-key="IncomeOrdersTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'del',
                title: '删除订单',
                onClick: () => removeBatch()
              },
              {
                title: '清理未支付',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => removeClean()
              },
              {
                title: '清理七天前订单',
                icon: DeleteOutlined,
                props: { type: 'danger' },
                onClick: () => removeCleanSevenDays()
              }
            ]"
          />
        </template>
        <template #productName="{ row }">
          <el-tooltip placement="top-start">
            <template #content>
              <div>商品名称: {{ row.productName }}</div>
              <div v-if="row.specText || row.skuName || row.categoryName"
                >规格: {{ row.specText || row.skuName || row.categoryName }}</div
              >
            </template>
            <span>
              {{ row.productName }}
              <span v-if="row.specText || row.skuName || row.categoryName">[{{ row.specText || row.skuName || row.categoryName }}]</span>
            </span>
          </el-tooltip>
        </template>
        <template #totalAmount="{ row }">
          {{
            row.totalAmount != null ? Number(row.totalAmount).toFixed(2) : ''
          }}
        </template>
        <template #shippingType="{ row }">
          <el-tag
            :type="shippingTypeTagType(row.shippingType)"
            :disable-transitions="true"
          >
            {{ shippingTypeText(row.shippingType) }}
          </el-tag>
        </template>
        <template #shippingInfo="{ row }">
          <div v-if="row.shippingType === 2">
            <div>{{ row.receiverName }} {{ row.receiverPhone }}</div>
            <div>{{ row.receiverAddress }}</div>
            <div v-if="row.trackingNumber">
              {{ row.shippingCompany }} {{ row.trackingNumber }}
            </div>
          </div>
          <span v-else>-</span>
        </template>
        <template #paymentType="{ row }">
          <span :style="{ color: getPayment(row.paymentType)?.color }">
            {{ getPayment(row.paymentType)?.name }}
          </span>
        </template>
        <template #status="{ row }">
          <el-tag :type="statusType(row.status)" :disable-transitions="true">
            {{ statusText(row.status) }}
          </el-tag>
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
          <btn-items divider type="link" :items="getActionItems(row)" />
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
  import type {
    ButtonItem,
    ButtonDropdownItem
  } from 'ele-admin-plus/es/ele-buttons/types';
  import { DeleteOutlined } from '@/components/icons';
  import OrdersSearch from './components/orders-search.vue';
  import {
    clearOrdersRecords,
    clearSenveDaysOrdersRecords,
    fillOrder,
    pageOrders,
    removeOrder,
    removeOrders
  } from '@/api/income/orders';
  import type { Order, OrderParam } from '@/api/income/orders/model';

  defineOptions({ name: 'IncomeOrders' });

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

  /** 订单状态文本 */
  const statusText = (status?: number) => {
    switch (status) {
      case 0:
        return '未付款';
      case 1:
        return '已付款';
      case 2:
        return '等待发货';
      case 1000:
        return '已退款';
      case 1001:
        return '部分退款';
      default:
        return '成功发货';
    }
  };

  /** 订单状态标签类型 */
  const statusType = (status?: number): StatusTagType => {
    switch (status) {
      case 0:
        return 'danger';
      case 1:
        return 'success';
      case 2:
        return 'warning';
      case 1000:
        return 'danger';
      case 1001:
        return 'danger';
      default:
        return 'primary';
    }
  };

  /** 发货方式文本 */
  const shippingTypeText = (type?: number) => {
    if (type === 0) {
      return '自动发货';
    }
    if (type === 1) {
      return '人工发货';
    }
    if (type === 2) {
      return '实物发货';
    }
    return '未知';
  };

  /** 发货方式标签类型 */
  const shippingTypeTagType = (type?: number) =>
    type === 0 ? 'primary' : type === 1 ? 'warning' : 'success';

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
      prop: 'orderId',
      label: '订单号',
      minWidth: 170
    },
    {
      prop: 'productName',
      label: '商品名称',
      minWidth: 170,
      slot: 'productName'
    },
    {
      prop: 'totalAmount',
      label: '订单金额',
      width: 110,
      align: 'center',
      sortable: 'custom',
      slot: 'totalAmount'
    },
    {
      prop: 'number',
      label: '采购数量',
      width: 100,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'shippingType',
      label: '发货方式',
      width: 100,
      align: 'center',
      slot: 'shippingType'
    },
    {
      columnKey: 'shippingInfo',
      label: '收货/物流',
      minWidth: 220,
      slot: 'shippingInfo'
    },
    {
      prop: 'paymentType',
      label: '付款方式',
      width: 100,
      align: 'center',
      slot: 'paymentType'
    },
    {
      prop: 'status',
      label: '订单状态',
      width: 110,
      align: 'center',
      sortable: 'custom',
      slot: 'status'
    },
    {
      prop: 'remark',
      label: '订单备注',
      minWidth: 120,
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
      width: 220,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Order[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageOrders({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: OrderParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开查看卡密弹窗 */
  const openEdit = (row?: Order) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/orders-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开发货弹窗 */
  const openShip = (row?: Order) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/orders-ship.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开详情弹窗 */
  const openDetail = (row: Order) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/orders-detail.vue'),
      componentProps: { data: row }
    });
  };

  /** 打开备注弹窗 */
  const openRemark = (row: Order) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/orders-remark.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开退款弹窗 */
  const openRefund = (row: Order) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/orders-refund.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 表格操作项 */
  const getActionItems = (row: Order): ButtonItem[] => {
    const items: ButtonItem[] = [];
    if (row.status === 0) {
      items.push({
        title: '掉单补发',
        props: { type: 'warning' },
        onClick: () => confirmFill(row)
      });
    }
    if ([1, 3, 1000, 1001].includes(row.status ?? -1)) {
      if (row.shippingType === 2) {
        items.push({
          title: '查看物流',
          onClick: () => openDetail(row)
        });
      } else {
        items.push({
          title: '查看卡密',
          onClick: () => openEdit(row)
        });
      }
    }
    if (row.status === 2) {
      items.push({
        title: row.shippingType === 2 ? '实物发货' : '我要发货',
        props: { type: 'warning' },
        onClick: () => openShip(row)
      });
    }
    const dropdownItems: ButtonDropdownItem[] = [
      { title: '订单详情', onClick: () => openDetail(row) }
    ];
    if (![1000, 1001].includes(row.status ?? -1)) {
      dropdownItems.push({
        title: '发起退款',
        danger: true,
        divided: true,
        onClick: () => onSubmitRefund(row)
      });
    }
    dropdownItems.push({
      title: '删除订单',
      danger: true,
      divided: true,
      onClick: () => confirmRemove(row)
    });
    items.push({
      preset: 'more',
      title: '更多操作',
      dropdownItems,
      dropdownProps: { trigger: 'click' }
    });
    return items;
  };

  /** 补发订单 */
  const confirmFill = (row: Order) => {
    ElMessageBox.confirm('确定要补发此订单吗？', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        fillOrder(row)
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

  /** 发起退款 */
  const onSubmitRefund = (row: Order) => {
    ElMessageBox.confirm(
      '您确定要发起退款吗? 退款金额将退回该用户的余额！',
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        openRefund(row);
      })
      .catch(() => {});
  };

  /** 删除单个 */
  const confirmRemove = (row: Order) => {
    ElMessageBox.confirm('确定要删除此订单吗？', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeOrder(row.orderId)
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
    ElMessageBox.confirm('确定要删除选中的订单吗?', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removeOrders(selections.value.map((d) => d.orderId))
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

  /** 清理未支付订单 */
  const removeClean = () => {
    ElMessageBox.confirm('确定要清理未付款记录吗?', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        clearOrdersRecords()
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

  /** 清理七天前订单 */
  const removeCleanSevenDays = () => {
    ElMessageBox.confirm(
      '确定要清理七天前的订单记录吗?，该操作会连带订单所属的卡密一起删除！',
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        clearSenveDaysOrdersRecords()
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
