<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      ref="proFormRef"
      :model="form"
      :items="items"
      @updateValue="setFieldValue"
    />
    <div>
      <el-button @click="submitForm">提交</el-button>
      <el-button @click="resetForm">重置</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单实例 */
  const proFormRef = ref(null);

  /** 表单数据 */
  const [form, resetFields, _assignFields, setFieldValue] = useFormData({
    nickname: '',
    sex: void 0
  });

  /** 表单项 */
  const items = ref([
    { label: '用户名', prop: 'nickname', type: 'input', required: true },
    { label: '性别', prop: 'sex', type: 'dictSelect', props: { code: 'sex' } }
  ]);

  /** 提交表单 */
  const submitForm = () => {
    proFormRef.value?.validate?.((valid) => {
      if (valid) {
        console.log('表单验证通过:', JSON.stringify(form));
      }
    });
  };

  /** 重置表单 */
  const resetForm = () => {
    resetFields();
    nextTick(() => {
      proFormRef.value?.clearValidate?.();
    });
  };
</script>
