<template>
  <div style="padding: 12px">
    <pre>{{ JSON.stringify(form, null, 4) }}</pre>
    <div>
      <el-button @click="onAssign">赋值</el-button>
      <el-button @click="onReset">重置</el-button>
      <el-button @click="onSet">只赋值单个字段</el-button>
    </div>
  </div>
</template>

<script setup>
  import { useFormData } from '@/utils/use-form-data';

  // 返回的 form 是已经进行 reactive 包装的了
  const [form, resetFields, assignFields, setFieldValue] = useFormData({
    userId: null,
    username: '',
    nickname: ''
  });
  // 数组解构名字可以随意命名, 顺序固定是[表单数据, 重置方法, 赋值方法, 赋值单个字段方法]
  // setFieldValue 赋值单个字段方法是 v1.1.8 新增
  // 数组解构形式是 v1.1.6 新增(也支持对象解构), 之前版本为对象解构形式
  /*
    const { form, resetFields, assignFields } = useFormData({
        userId: null,
        username: '',
        nickname: ''
    });
    */

  /*  assignFields 用于给 form 的每个字段赋新的值，不会改变 form 的字段数量 */
  const onAssign = () => {
    assignFields({
      userId: 1,
      username: 'admin',
      nickname: '管理员',
      createTime: '2022/09/03 10:35:00'
    });
    // 例如上面的 createTime 字段就不会赋值给 form

    // assignFields 还可设置参数二指定要忽略赋值的字段, 如:
    /*
        assignFields({
            userId: 1,
            username: 'admin',
            nickname: '管理员',
            createTime: '2022/09/03 10:35:00'
        }, ['userId', 'username']);
        */
    // 这样 userId, username, createTime 字段都不会赋值给 form

    // 如果希望赋值后再调用 resetFields 时重置到此次赋值的数据, 可设置参数二为 true :
    /*
        assignFields({
            userId: 1,
            username: 'admin',
            nickname: '管理员',
            createTime: '2022/09/03 10:35:00'
        }, true);  // v1.2.0新增
        */

    // 如果嫌麻烦没有指定初始字段时想要赋值不受约束应该使用原生的 Object.assign
    /*
        Object.assign(form, {
            userId: 1,
            username: 'admin',
            nickname: '管理员',
            createTime: '2022/09/03 10:35:00'
        });
        */
  };

  /*  resetFields 用于把 form 的每个字段重置为初始值 */
  const onReset = () => {
    resetFields(); // resetFields 不传参数就是重置所有字段
    // 例如只重置指定字段可以传参数表明要重置的字段名, v1.1.8新增
    // resetFields('username');
    // resetFields('userId');
    // 例如重置时排除某些字段使用参数二设置, v1.2.1新增
    // resetFields(void 0, ['userId', 'username']);
  };

  /*  setFieldValue 用于只赋值单个字段, v1.1.8新增 */
  const onSet = () => {
    setFieldValue('nickname', '管理员');
    // setFieldValue 赋值时不受初始字段约束, 即使初始没有指定的字段属性也能成功赋值
    // setFieldValue 的参数一属性名还支持复杂的格式, v1.3.0新增
    // setFieldValue('department.departmentId', 1);
    // setFieldValue('department.departmentName', '研发部');
    // 支持复杂属性名格式是通过 lodash 的 set 方法实现的, 支持的更多格式(如数组)查看 lodash 文档
  };
</script>
