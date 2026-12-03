<!-- 订单详情弹窗 -->
<template>
  <ele-modal title="订单详情" :width="460" v-bind="modalProps">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="订单号">
        {{ props.data?.orderId }}
      </el-descriptions-item>
      <el-descriptions-item label="商品名称">
        {{ props.data?.productName }}
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.specText || props.data?.skuName || props.data?.categoryName" label="商品规格">
        {{ props.data?.specText || props.data?.skuName || props.data?.categoryName }}
      </el-descriptions-item>
      <el-descriptions-item label="购买数量">
        {{ props.data?.number }} 个
      </el-descriptions-item>
      <el-descriptions-item label="发货方式">
        {{ shippingTypeText }}
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.receiverName" label="收货信息">
        {{ props.data?.receiverName }} {{ props.data?.receiverPhone }}
        <div>{{ props.data?.receiverAddress }}</div>
      </el-descriptions-item>
      <el-descriptions-item
        v-if="props.data?.shippingCompany || props.data?.trackingNumber"
        label="物流信息"
      >
        {{ props.data?.shippingCompany }}
        <span v-if="props.data?.trackingNumber">
          {{ props.data?.trackingNumber }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.shippedTime" label="发货时间">
        {{ formatTime(props.data?.shippedTime) }}
      </el-descriptions-item>
      <el-descriptions-item label="使用优惠券">
        <el-tag
          :type="props.data?.isCoupon == 1 ? 'danger' : 'success'"
          :disable-transitions="true"
        >
          {{ props.data?.isCoupon == 1 ? '使用' : '未使用' }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.couponId" label="优惠券代码">
        {{ props.data?.couponCode }}
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.serialNumber" label="流水号">
        {{ props.data?.serialNumber }}
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.paymentTime" label="支付时间">
        {{ formatTime(props.data?.paymentTime) }}
      </el-descriptions-item>
      <el-descriptions-item label="买家IP">
        {{ props.data?.buyerIp }}
      </el-descriptions-item>
      <el-descriptions-item label="下单设备">
        {{ props.data?.buyDevice }}
      </el-descriptions-item>
      <el-descriptions-item v-if="props.data?.attachInfo" label="附加信息">
        {{ props.data?.attachInfo }}
      </el-descriptions-item>
    </el-descriptions>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';
  import dayjs from 'dayjs';
  import { useModal } from 'ele-admin-plus';
  import type { Order } from '@/api/income/orders/model';

  defineOptions({ name: 'OrdersDetail' });

  const props = defineProps<{
    /** 查看的数据 */
    data?: Order | null;
  }>();

  const { modalProps } = useModal();

  /** 发货方式文本 */
  const shippingTypeText = computed(() => {
    const type = props.data?.shippingType;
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
  });

  /** 格式化时间 */
  const formatTime = (value?: string) => {
    return value ? dayjs(value).format('YYYY-MM-DD HH:mm:ss') : '';
  };
</script>
