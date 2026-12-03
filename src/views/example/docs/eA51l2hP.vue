<!-- 生成的配置可以直接 v-bind 给 ProForm -->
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
  import { reactive } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  // 因为表单数据是自己维护的而不是 ProForm 组件维护的,
  // 所以表单构建中的初始值 initValue 配置也需要自己处理,
  // 可以直接使用封装的方法 getFormInitValue 获取初始值
  import { getFormInitValue } from '@/components/ProForm/util';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单配置 */
  const config = reactive({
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
  });

  /** 表单数据 */
  const [form, resetFields, _assignFields, setFieldValue] = useFormData(
    // 这里通过 getFormInitValue 方法传递表单配置的 items 获取初始值
    getFormInitValue(config.items)
  );
  // 如果没用 useFormData 自己用 reactive 也是一样的操作

  /** 提交表单 */
  const handleSubmit = (form) => {
    console.log(form);
  };

  /** 重置表单 */
  const handleReset = () => {
    resetFields();
  };
</script>
