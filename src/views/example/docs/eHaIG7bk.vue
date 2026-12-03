<template>
  <ele-loading :loading="loading">
    <h1 style="padding: 60px 20px">Hello</h1>
    <template #spinner>
      <el-icon class="is-loading">
        <Loading />
      </el-icon>
    </template>
  </ele-loading>
</template>

<script setup>
  import { ref } from 'vue';
  import { Loading } from '@element-plus/icons-vue';

  const loading = ref(true);
</script>
