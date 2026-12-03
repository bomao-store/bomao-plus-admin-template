<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      v-bind="config"
      :model="form"
      @updateValue="setFieldValue"
      @submit="handleSubmit"
      @reset="handleReset"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import { getFormInitValue } from '@/components/ProForm/util';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单配置 */
  const config = ref({});

  /** 表单数据, 这里可以先不设置初始值 */
  const [form, resetFields, assignFields, setFieldValue] = useFormData({});

  /** 提交表单 */
  const handleSubmit = (form) => {
    console.log(form);
  };

  /** 重置表单 */
  const handleReset = () => {
    resetFields();
  };

  // 模拟异步请求数据
  setTimeout(() => {
    config.value = {
      labelWidth: 80,
      footer: true,
      items: [
        {
          key: 'fcnhfuyzs8lii4it',
          prop: 'reason',
          label: '请假事由',
          type: 'textarea',
          required: true,
          props: { placeholder: '请输入请假事由' },
          initValue: '这是初始的请假理由'
        },
        {
          key: 'fgickky2c7f9tfvf',
          prop: 'type',
          label: '请假类型',
          type: 'radio',
          required: true,
          props: {
            options: [
              { label: '事假', value: '1' },
              { label: '病假', value: '2' },
              { label: '调休', value: '3' }
            ]
          },
          initValue: '1',
          requiredMessage: '请选择请假类型'
        }
      ]
    };
    // 这里通过 getFormInitValue 获取初始值后通过 assignFields 赋值表单
    assignFields(getFormInitValue(config.value?.items), true);
    // assignFields 参数二设置为 true 之后再调用 resetFields 就会重置到此次设置的初始值
    // assignFields 参数二为 true 时赋值用的是 Object.assign 所有字段都会赋值给表单
  }, 2000);
</script>
