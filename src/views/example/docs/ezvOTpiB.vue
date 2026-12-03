<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      :model="form"
      :items="items"
      :footer="true"
      :grid="{ span: 12 }"
      @updateValue="setFieldValue"
      @submit="onSubmit"
      @reset="resetFields"
    />
    <div>
      <el-button @click="setData">赋值表单</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单数据 */
  const [form, resetFields, assignFields, setFieldValue] = useFormData({
    nickname: '',
    sex: void 0,
    roles: [],
    birthday: '',
    introduction: ''
  });

  /** 表单项 */
  const items = ref([
    { label: '用户名', prop: 'nickname', type: 'input', required: true },
    {
      label: '性别',
      prop: 'sex',
      type: 'dictSelect',
      props: { code: 'sex' },
      required: true
    },
    {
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
    { label: '出生日期', prop: 'birthday', type: 'date', required: true },
    {
      label: '个人简介',
      prop: 'introduction',
      type: 'textarea',
      colProps: { span: 24 }
    }
  ]);

  /** 提交 */
  const onSubmit = () => {
    console.log('form:', JSON.stringify(form));
  };

  /** 赋值表单 */
  const setData = () => {
    assignFields({
      nickname: '管理员',
      sex: '1',
      roles: [1, 2],
      birthday: '2024-02-26',
      introduction: '这家伙很懒，什么都不说~'
    });
  };
</script>
