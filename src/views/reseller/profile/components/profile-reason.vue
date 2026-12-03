<!-- 拒绝/停用分销商 -->
<template>
  <ele-modal
    form
    :width="440"
    :title="mode === 'reject' ? '拒绝分销商申请' : '停用分销商'"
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
      <el-form-item :label="mode === 'reject' ? '拒绝原因' : '停用原因'" prop="reason">
        <el-input
          v-model.trim="form.reason"
          type="textarea"
          :rows="4"
          :maxlength="500"
          show-word-limit
          :placeholder="
            mode === 'reject' ? '请填写拒绝原因，将展示给申请人' : '请填写停用原因'
          "
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => closeModal() },
          {
            preset: 'save',
            title: mode === 'reject' ? '确认拒绝' : '确认停用',
            onClick: () => handleSave()
          }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import {
    disableResellerProfile,
    rejectResellerProfile
  } from '@/api/reseller';
  import type { ResellerProfile } from '@/api/reseller/model';

  const props = defineProps<{
    data?: ResellerProfile | null;
    mode?: 'reject' | 'disable';
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();
  const formRef = ref<FormInstance | null>(null);
  const loading = ref(false);

  const [form] = useFormData<{ reason: string }>({ reason: '' });

  const rules = reactive<FormRules>({
    reason: [
      { required: true, message: '请填写原因', trigger: 'blur' },
      { max: 500, message: '原因不能超过500字', trigger: 'blur' }
    ]
  });

  const handleSave = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      const request =
        props.mode === 'reject'
          ? rejectResellerProfile(props.data?.id as number, form.reason)
          : disableResellerProfile(props.data?.id as number, form.reason);
      request
        .then((msg) => {
          loading.value = false;
          EleMessage.success({ message: msg, plain: true });
          emit('done');
          closeModal();
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error({ message: e.message, plain: true });
        });
    });
  };
</script>
