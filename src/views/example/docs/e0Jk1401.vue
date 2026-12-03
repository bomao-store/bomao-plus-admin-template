<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      v-model:selections="selections"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 48,
      align: 'center',
      selectable: (row) => {
        // 禁用 id 为 45、47、48 的数据的复选框
        return ![45, 47, 48].includes(row.userId);
      }
    },
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const selections = ref([]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>
