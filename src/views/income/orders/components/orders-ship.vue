<!-- 订单发货弹窗 -->
<template>
  <ele-modal
    form
    :width="isPhysical ? 520 : 380"
    :title="isPhysical ? '实物发货' : '我要发货'"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-descriptions
      v-if="isPhysical"
      :column="1"
      border
      size="small"
      style="margin-bottom: 16px"
    >
      <el-descriptions-item label="收货人">
        {{ data?.receiverName }} {{ data?.receiverPhone }}
      </el-descriptions-item>
      <el-descriptions-item label="收货地址">
        {{ data?.receiverAddress }}
      </el-descriptions-item>
    </el-descriptions>
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      @submit.prevent=""
    >
      <template v-if="isPhysical">
        <el-form-item label="物流公司" prop="shippingCompany">
          <el-input
            clearable
            :maxlength="100"
            v-model="form.shippingCompany"
            placeholder="请输入物流公司，如顺丰/中通"
          />
        </el-form-item>
        <el-form-item label="物流单号" prop="trackingNumber">
          <el-input
            clearable
            :maxlength="100"
            v-model="form.trackingNumber"
            placeholder="请输入物流单号"
          />
        </el-form-item>
      </template>
      <el-form-item v-else label="输入发货内容" prop="cardSecretInfo">
        <el-input
          clearable
          type="textarea"
          :rows="6"
          v-model="form.cardSecretInfo"
          placeholder="请输入要发货内容"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          {
            preset: 'save',
            title: '立即发货',
            onClick: () => save()
          }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { computed, reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { delivery } from '@/api/income/orders';
  import type { Order } from '@/api/income/orders/model';

  defineOptions({ name: 'OrdersShip' });

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Order | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 是否是实物发货 */
  const isPhysical = computed(() => props.data?.shippingType === 2);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Order>({
    orderId: void 0,
    shippingType: void 0,
    cardSecretInfo: void 0,
    shippingCompany: '',
    trackingNumber: ''
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    cardSecretInfo: [
      {
        validator: (_rule, value, callback) => {
          if (!isPhysical.value && !String(value ?? '').trim()) {
            callback(new Error('请输入需要发货的内容'));
            return;
          }
          callback();
        },
        trigger: 'blur'
      }
    ],
    shippingCompany: [
      {
        validator: (_rule, value, callback) => {
          if (isPhysical.value && !String(value ?? '').trim()) {
            callback(new Error('请输入物流公司'));
            return;
          }
          callback();
        },
        trigger: 'blur'
      }
    ],
    trackingNumber: [
      {
        validator: (_rule, value, callback) => {
          if (isPhysical.value && !String(value ?? '').trim()) {
            callback(new Error('请输入物流单号'));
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

  /** 订单发货 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      delivery(form)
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
  }
</script>
