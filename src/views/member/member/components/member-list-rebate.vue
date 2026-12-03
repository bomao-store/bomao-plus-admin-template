<!-- 返现比例弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    title="修改返现比例"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-form-item label="当前比例">
        <el-input
          disabled
          :model-value="data?.rebatePercentage"
          placeholder="请输入当前比例"
        />
      </el-form-item>
      <el-form-item label="返现比例" prop="rebatePercentage">
        <el-input-number
          class="ele-fluid"
          placeholder="请输入返现比例"
          v-model="form.rebatePercentage"
          :min="0"
          :max="100"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          { preset: 'save', onClick: () => handleSave() }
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
  import { updateRebatePercentage } from '@/api/member/member';
  import type { Member, RebateField } from '@/api/member/member/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Member | null;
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
  const [form, _resetFields, assignFields] = useFormData<RebateField>({
    id: void 0,
    rebatePercentage: 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    rebatePercentage: [
      {
        required: true,
        message: '请输入返现比例',
        type: 'number',
        trigger: 'blur'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存编辑 */
  const handleSave = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      updateRebatePercentage(form)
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

  /** 回显数据 */
  if (props.data) {
    assignFields(props.data);
  }
</script>
