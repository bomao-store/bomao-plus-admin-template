<!-- 订单编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    :title="isUpdate ? '修改订单' : '添加订单'"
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
      <el-form-item label="卡密信息" prop="cardSecretInfo">
        <el-input
          clearable
          type="textarea"
          :rows="6"
          v-model="form.cardSecretInfo"
          placeholder="请输入卡密信息"
        />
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
  import { addOrder, updateOrder } from '@/api/income/orders';
  import type { Order } from '@/api/income/orders/model';

  defineOptions({ name: 'OrdersEdit' });

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Order | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 是否是修改 */
  const isUpdate = ref(false);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Order>({
    orderId: void 0,
    serialNumber: void 0,
    cardSecretInfo: void 0,
    attachInfo: void 0,
    instructions: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    cardSecretInfo: [
      {
        required: true,
        message: '请输入卡密信息',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存编辑 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      const saveOrUpdate = isUpdate.value ? updateOrder : addOrder;
      saveOrUpdate(form)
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
    assignFields(props.data);
    isUpdate.value = true;
  }
</script>
