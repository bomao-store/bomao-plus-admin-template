<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      :model="formData"
      :items="formItems"
      @updateValue="setFieldValue"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { usePermission } from '@/utils/use-permission';
  const { hasPermission } = usePermission();

  /** 表单数据 */
  const [formData, _resetFields, _assignFields, setFieldValue] = useFormData({
    nickname: '',
    sex: void 0,
    roles: []
  });

  /** 表单项 */
  const formItems = ref([
    {
      label: '性别',
      prop: 'sex',
      type: 'dictSelect',
      props: { code: 'sex' },
      required: true
    },
    {
      // 例如表单项 sex 字典下拉的选中值为 '1' 时才显示表单项 roles
      vIf: () => formData.sex == '1', // 注意要为 Function 才会是响应式
      label: '角色',
      prop: 'roles',
      type: 'multipleSelect',
      options: [
        { label: '管理员', value: 1 },
        { label: '普通用户', value: 2 },
        { label: '游客', value: 3 }
      ],
      required: true
    },
    {
      // 也可以直接为字符串写 js 代码, 通过 form 读取表单数据
      vIf: `form.sex == '1'`,
      label: '手机号',
      prop: 'phone',
      type: 'input',
      required: true
    },
    {
      // 例如 roles 的选中值包含 1 或者 2 时才显示 birthday
      vIf: 'form.roles && (form.roles.includes(1) || form.roles.includes(2))',
      label: '出生日期',
      prop: 'birthday',
      type: 'date',
      required: true
    },
    {
      // 例如有某个权限才显示, 注意要为 Function 才会是响应式
      vIf: () => hasPermission('sys:user:add'),
      label: '用户名',
      prop: 'nickname',
      type: 'input',
      required: true
    }
  ]);
</script>
