<template>
  <div style="padding: 12px">
    <ele-virtual-table
      :height="360"
      row-key="userId"
      :columns="columns"
      :data="data"
    />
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

  const data = ref([]);

  data.value = Array.from({ length: 2000 }).map((_, i) => {
    return {
      userId: i + 1,
      username: 'user-' + String(i + 1).padStart(6, '0'),
      nickname: `用户${i + 1}`
    };
  });
</script>
