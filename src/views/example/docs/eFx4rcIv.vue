<template>
  <div style="padding: 12px">
    <ele-steps :active="active" finish-status="success" :items="items" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref(0);

  // 也可以使用计算属性
  const items = ref([
    { key: 1, title: '第一步', description: '填写转账信息' },
    { key: 2, title: '第二步', description: '确认转账信息' },
    { key: 3, title: '第三步', description: '转账成功' }
  ]);
</script>
