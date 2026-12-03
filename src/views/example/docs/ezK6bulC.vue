<!-- 正常表格的插槽优先级会高于 formatter 方法, 但导出时插槽会被忽略, -->
<!-- 所以同时设置插槽和 formatter 方法时就相当于插槽作为正常显示, formatter 方法作为导出时显示 -->
<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :tools="['reload', 'export', 'maximized']"
    >
      <template #roles="{ row }">
        <!-- 例如角色列是一个数组正常是循环后用标签显示的 -->
        <el-tag v-for="item in row.roles" :key="item.roleId">{{
          item.roleName
        }}</el-tag>
      </template>
      <template #status="{ row }">
        <!-- 例如状态列正常是用的开关组件 -->
        <el-switch
          :model-value="row.status === 0"
          @change="(checked) => editStatus(checked, row)"
        />
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers, updateUserStatus } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户名',
      prop: 'nickname'
    },
    {
      label: '角色',
      columnKey: 'roles',
      slot: 'roles',
      // 使用 formatter 方法设置导出时显示的文本
      formatter: (row) => row.roles.map((d) => d.roleName).join(',')
    },
    {
      label: '状态',
      prop: 'status',
      slot: 'status',
      // 使用 formatter 方法设置导出时显示的文本
      formatter: (row) => (row.status == 0 ? '正常' : '冻结')
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const editStatus = (checked, row) => {
    const status = checked ? 0 : 1;
    updateUserStatus(row.userId, status)
      .then((msg) => {
        row.status = status;
        console.log(msg);
      })
      .catch((e) => {
        console.error(e.message);
      });
  };
</script>
