<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 表格列
  const columns = ref([
    {
      label: '用户账号',
      prop: 'username',
      sortable: 'custom'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: 'custom'
    }
  ]);

  // 表格数据源
  const datasource = ({ pages, orders }) => {
    console.log({ pages, orders });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          list: [
            { userId: 1, username: 'admin', nickname: '管理员' },
            { userId: 2, username: 'user01', nickname: '用户一' }
          ],
          count: 2
        });
      }, 1000);
    });
  };
</script>
