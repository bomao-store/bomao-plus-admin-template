<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue">
      <template #accountPrefix>
        <el-icon>
          <User />
        </el-icon>
      </template>
      <template #accountSuffix>
        <el-icon>
          <Lock />
        </el-icon>
      </template>
      <template #nameSuffix>
        <ele-text type="danger">￥</ele-text>
      </template>
    </pro-form>
  </div>
</template>

<script setup>
  import { shallowRef } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { User, Lock } from '@element-plus/icons-vue';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: ''
  });

  /** 表单项 */
  const items = shallowRef([
    {
      label: '账号',
      prop: 'account',
      type: 'input',
      slots: {
        prefix: 'accountPrefix',
        suffix: 'accountSuffix'
      }
    },
    {
      label: '姓名',
      prop: 'name',
      type: 'input',
      slots: {
        suffix: 'nameSuffix'
      },
      props: {
        prefixIcon: User,
        // 还可以设置更多的属性
        placeholder: '请输入2~8位的姓名',
        maxlength: 8,
        clearable: false
      }
    }
  ]);
</script>
