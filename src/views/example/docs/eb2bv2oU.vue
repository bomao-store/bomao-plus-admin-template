<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="formItems" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { computed } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    nickname: '',
    sex: void 0,
    roles: []
  });

  /** 表单项 */
  const formItems = computed(() => {
    const items = [
      { label: '用户名', prop: 'nickname', type: 'input', required: true },
      {
        label: '性别',
        prop: 'sex',
        type: 'dictSelect',
        props: { code: 'sex' },
        required: true
      }
    ];
    // 例如表单项 sex 字典下拉的选中值为 '1' 时才显示表单项 roles
    if (form.sex == '1') {
      items.push({
        label: '角色',
        prop: 'roles',
        type: 'multipleSelect',
        options: [
          { label: '管理员', value: 1 },
          { label: '普通用户', value: 2 },
          { label: '游客', value: 3 }
        ],
        required: true
      });
    }
    return items;
  });
</script>
