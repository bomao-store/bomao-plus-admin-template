<template>
  <div style="padding: 12px">
    <pre>{{ JSON.stringify(form, null, 4) }}</pre>
    <div>
      <el-button @click="onAssign">赋值</el-button>
      <el-button @click="onReset">重置</el-button>
      <el-button @click="onReset2">只重置 username 字段</el-button>
      <el-button @click="onReset3">只重置 userId 字段</el-button>
      <el-button @click="onReset4">重置时设置排除字段</el-button>
    </div>
  </div>
</template>

<script setup>
  import { useFormData } from '@/utils/use-form-data';

  /** useFormData 指定表单的初始值, 重置时会重置到初始值 */
  const [form, resetFields, assignFields] = useFormData({
    userId: null,
    username: '',
    nickname: ''
  });

  /** resetFields 用于把 form 的每个字段重置为初始值 */
  const onReset = () => {
    resetFields();
  };

  /** 例如只重置指定字段可以传参数表明要重置的字段名 */
  const onReset2 = () => {
    resetFields('username'); // v1.1.8新增
  };

  const onReset3 = () => {
    resetFields('userId');
  };

  /** 例如重置时排除某些字段使用参数二设置 */
  const onReset4 = () => {
    resetFields(void 0, ['userId', 'username']); // v1.2.1新增
  };

  /** assignFields 用于给 form 的每个字段赋新的值, 不会改变 form 的字段数量 */
  const onAssign = () => {
    assignFields({
      userId: 1,
      username: 'admin',
      nickname: '管理员',
      createTime: '2022/09/03 10:35:00'
    });
  };
</script>
