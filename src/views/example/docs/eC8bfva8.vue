<template>
  <ele-loading
    :loading="loading"
    text="正在玩命加载中~"
    :spinner-style="{ background: 'rgba(122, 122, 122, 0.8)' }"
    style="padding: 60px 20px"
  >
    <h1>Hello</h1>
  </ele-loading>
</template>

<script setup>
  import { ref } from 'vue';

  const loading = ref(true);
</script>
