<template>
  <div style="padding: 12px">
    <pre>{{ JSON.stringify(form, null, 4) }}</pre>
    <div>
      <el-button @click="onSet">只赋值 nickname 字段</el-button>
      <el-button @click="onSet2">赋值 department.departmentId</el-button>
      <el-button @click="onSet3">赋值 department.departmentName</el-button>
      <el-button @click="onReset">重置</el-button>
    </div>
  </div>
</template>

<script setup>
  import { useFormData } from '@/utils/use-form-data';

  /** useFormData 指定表单的初始值, 重置时会重置到初始值 */
  const [form, resetFields, _assignFields, setFieldValue] = useFormData({
    userId: null,
    username: '',
    nickname: ''
  });

  /** setFieldValue 用于只赋值单个字段 */
  const onSet = () => {
    setFieldValue('nickname', '管理员');
    // setFieldValue 赋值时不受初始字段约束, 即使初始没有指定的字段属性也能成功赋值
  };

  /** setFieldValue 的参数一属性名还支持复杂的格式, v1.3.0新增 */
  const onSet2 = () => {
    setFieldValue('department.departmentId', 1);
    // 支持复杂属性名格式是通过 lodash 的 set 方法实现的, 支持的更多格式(如数组)查看 lodash 文档
  };

  const onSet3 = () => {
    setFieldValue('department.departmentName', '研发部');
  };

  /** resetFields 用于把 form 的每个字段重置为初始值 */
  const onReset = () => {
    resetFields();
  };
</script>
