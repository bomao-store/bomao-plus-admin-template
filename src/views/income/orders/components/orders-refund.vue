<!-- 订单退款弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    title="输入退款金额"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      @submit.prevent=""
    >
      <el-form-item label="退款方式" prop="refundType">
        <el-radio-group v-model="form.refundType">
          <el-radio :value="0">全部退款</el-radio>
          <el-radio :value="1">部分退款</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="退款金额" prop="refundAmount">
        <div style="display: flex; align-items: center; width: 100%">
          <el-input-number
            :min="0"
            :max="999999"
            class="ele-fluid"
            placeholder="请输入退款金额"
            v-model="form.refundAmount"
            :disabled="form.refundType === 0"
          />
          <span style="margin-left: 8px">元</span>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          { preset: 'save', onClick: () => save() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { ref, reactive } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { submitOrdersRefund } from '@/api/income/orders';
  import type { Order, OrderParam } from '@/api/income/orders/model';

  defineOptions({ name: 'OrdersRefund' });

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Order | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form] = useFormData<OrderParam>({
    orderId: void 0,
    refundType: 0,
    refundAmount: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    refundAmount: [
      {
        validator: (_rule, value, callback) => {
          if (form.refundType === 1 && (value == null || value === '')) {
            callback(new Error('请输入需要退款的金额'));
            return;
          }
          callback();
        },
        trigger: 'blur'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存退款 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      submitOrdersRefund(form)
        .then((msg) => {
          loading.value = false;
          EleMessage.success({ message: msg, plain: true });
          emit('done');
          handleCancel();
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error({ message: e.message, plain: true });
        });
    });
  };

  /** 修改赋值 */
  if (props.data) {
    form.orderId = props.data.orderId;
    form.refundType = 0;
    form.refundAmount = void 0;
  }
</script>
