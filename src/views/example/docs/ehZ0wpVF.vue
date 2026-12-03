<template>
  <div style="padding: 12px">
    <pre>{{ JSON.stringify(form, null, 4) }}</pre>
    <div>
      <el-button @click="onAssign">赋值不改变字段数量</el-button>
      <el-button @click="onAssign2">赋值设置忽略字段</el-button>
      <el-button @click="onAssign3">赋值同时改变初始值</el-button>
      <el-button @click="onAssign4">赋值同时改变初始值2</el-button>
      <el-button @click="onReset">重置</el-button>
    </div>
  </div>
</template>

<script setup>
  import { useFormData } from '@/utils/use-form-data';
  import { pick /* , omit */ } from 'lodash-es';

  /** useFormData 指定表单的初始值, 重置时会重置到初始值 */
  const [form, resetFields, assignFields] = useFormData({
    userId: null,
    username: '',
    nickname: ''
  });

  /** assignFields 用于给 form 的每个字段赋新的值, 不会改变 form 的字段数量 */
  const onAssign = () => {
    assignFields({
      userId: 1,
      username: 'admin',
      nickname: '管理员',
      createTime: '2022/09/03 10:35:00'
    });
    // 上面的 createTime 字段就不会赋值给 form
  };

  /** assignFields 还可设置参数二指定要忽略赋值的字段 */
  const onAssign2 = () => {
    const data = {
      userId: 2,
      username: 'admin2',
      nickname: '管理员2',
      createTime: '2022/09/04 10:35:00'
    };
    assignFields(data, ['userId', 'username']);
    // 这样 userId, username, createTime 字段都不会赋值给 form
  };

  /** 如果希望赋值后再调用 resetFields 时重置到此次赋值的数据, 可设置参数二为 true */
  const onAssign3 = () => {
    const data = {
      userId: 3,
      username: 'admin3',
      nickname: '管理员3',
      createTime: '2022/09/05 10:35:00'
    };
    assignFields(data, true); // 参数二支持为 true 是 v1.2.0新增
    // 参数二为 true 时赋值用的是 Object.assign 所有字段都会赋值给表单
    // 也就是说参数二为 true 时会改变调用 useFormData 时指定的表单初始值
  };

  /** 改变初始值时也想只要数据中的部分字段, 可以使用 lodash 的 pick, omit 等 */
  const onAssign4 = () => {
    const data = {
      userId: 4,
      username: 'admin4',
      nickname: '管理员4',
      createTime: '2022/09/06 10:35:00'
    };
    assignFields(pick(data, ['nickname', 'createTime']), true);
    // 这样下次再调用 assignFields 赋值时只会赋值 nickname, createTime 两个字段
    // 下次再调用 resetFields 时会重置到此次赋值的数据
  };

  /** resetFields 用于把 form 的每个字段重置为初始值 */
  const onReset = () => {
    resetFields();
  };
</script>
