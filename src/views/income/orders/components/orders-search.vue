<!-- 搜索表单 -->
<template>
  <ele-card search-form>
    <el-form label-width="80px" @keyup.enter="search" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="用户邮箱">
            <el-input
              clearable
              v-model.trim="form.email"
              placeholder="请输入用户邮箱"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="订单号">
            <el-input
              clearable
              v-model="form.orderId"
              placeholder="请输入订单号"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="产品名称">
            <el-input
              clearable
              v-model.trim="form.productName"
              placeholder="请输入产品名称"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="卡密信息">
            <el-input
              clearable
              v-model.trim="form.cardSecretInfo"
              placeholder="请输入卡密信息"
            />
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="发货方式">
            <el-select
              clearable
              class="ele-fluid"
              v-model="form.shippingType"
              placeholder="请选择发货方式"
            >
              <el-option label="自动发货" :value="0" />
              <el-option label="人工发货" :value="1" />
              <el-option label="实物发货" :value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="退款方式">
            <el-select
              clearable
              class="ele-fluid"
              v-model="form.refundType"
              placeholder="请选择退款方式"
              @change="onRefundTypeChange"
            >
              <el-option label="全部退款" :value="1000" />
              <el-option label="部分退款" :value="1001" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
          <el-form-item label="订单状态">
            <el-select
              clearable
              class="ele-fluid"
              v-model="form.status"
              placeholder="请选择订单状态"
              @change="onStatusChange"
            >
              <el-option label="未支付" :value="0" />
              <el-option label="已支付" :value="1" />
              <el-option label="待发货" :value="2" />
              <el-option label="已发货" :value="3" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :lg="6" :md="8" :sm="12" :xs="24">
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
</template>

<script lang="ts" setup>
  import { useFormData } from '@/utils/use-form-data';
  import type { OrderParam } from '@/api/income/orders/model';

  defineOptions({ name: 'OrdersSearch' });

  const emit = defineEmits<{
    (e: 'search', where?: OrderParam): void;
  }>();

  /** 表单数据 */
  const [form, resetFields] = useFormData<OrderParam>({
    email: '',
    orderId: void 0,
    productName: '',
    cardSecretInfo: '',
    shippingType: void 0,
    status: void 0,
    refundType: void 0,
    paymentType: void 0
  });

  /** 退款方式与订单状态是同一状态字段的两种筛选方式 */
  const onRefundTypeChange = () => {
    form.status = void 0;
  };

  /** 订单状态与退款方式互斥 */
  const onStatusChange = () => {
    form.refundType = void 0;
  };

  /** 搜索 */
  const search = () => {
    emit('search', { ...form });
  };

  /** 重置 */
  const reset = () => {
    resetFields();
    search();
  };
</script>
