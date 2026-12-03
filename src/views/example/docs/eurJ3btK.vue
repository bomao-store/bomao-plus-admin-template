<template>
  <div style="padding: 12px">
    <ele-pro-table
      virtual
      :height="280"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置
  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center'
    },
    {
      label: '用户账号',
      prop: 'username',
      sortable: 'custom'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: 'custom'
    },
    {
      label: '创建时间',
      prop: 'createTime',
      sortable: 'custom'
    }
  ]);

  /* 表格数据源 */
  const datasource = ({ pages, orders }) => {
    return pageUsers({ ...orders, ...pages });
  };
</script>
