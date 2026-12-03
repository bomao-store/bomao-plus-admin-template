<template>
  <ele-loading :loading="loading">
    <h1 style="padding: 60px 20px">Hello</h1>
  </ele-loading>
</template>

<script setup>
  import { ref } from 'vue';

  const loading = ref(true);
</script>
