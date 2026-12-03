<template>
  <div style="padding: 12px">
    <ele-data-table row-key="userId" :columns="columns" :data="data" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { listUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    },
    {
      label: '创建时间',
      prop: 'createTime',
      formatter: (row) =>
        dayjs(row.createTime, 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD')
    }
  ]);

  const data = ref([]);

  listUsers().then((list) => {
    data.value = list;
  });
</script>
