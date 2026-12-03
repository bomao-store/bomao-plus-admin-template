<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    roles: []
  });

  /** 表单项 */
  const items = ref([
    {
      label: '角色',
      prop: 'roles',
      type: 'multipleSelect',
      options: [
        { label: '管理员', value: 1 },
        { label: '普通用户', value: 2 },
        { label: '游客', value: 3 }
      ],
      props: {
        // 例如设置更多属性
        placeholder: '请至少选择一个角色~',
        clearable: false,
        // 例如设置 class
        class: 'ele-fluid',
        // 例如设置样式
        style: {
          marginTop: '80px'
        },
        // 例如监听下拉框的 change 事件
        onChange: (values) => {
          console.log(values);
        }
        // 平常用的 @xxx 监听事件是单文件组件的语法糖, 编译后都是 onXxx 格式, 可查看 Vue 渲染函数章节
      }
    }
  ]);
</script>
