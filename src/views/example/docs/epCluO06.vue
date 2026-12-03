<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
    <div>
      <el-button @click="reload">刷新数据</el-button>
      <el-button @click="reload2">跳转到第二页</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const tableRef = ref(null);

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const datasource = ({ pages, where }) => {
    return pageUsers({ ...where, ...pages });
  };

  const reload = () => {
    // 可以不带任何参数，就会保留当前的分页和搜索参数
    tableRef.value?.reload?.();
    /*
        // 回到第一页
        tableRef.value?.reload?.({ page: 1 });

        // 同时修改页码和每页数量
        tableRef.value?.reload?.({ page: 2, limit: 5 });

        // 设置搜索条件
        tableRef.value?.reload?.({ page: 1, where: { username: 'admin' } });
        */
  };

  const reload2 = () => {
    tableRef.value?.reload?.({ page: 2 });
  };
</script>
