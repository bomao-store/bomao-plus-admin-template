<template>
  <div style="padding: 12px">
    <ele-data-table row-key="userId" :columns="columns" :data="data" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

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

  const data = ref([
    { userId: 1, username: 'admin', nickname: '管理员' },
    { userId: 2, username: 'user01', nickname: '用户一' }
  ]);
</script>
