<template>
  <div style="padding: 16px">
    <ele-cron-panel v-model="cron" />
    <div style="margin: 16px 0">{{ cron }}</div>
    <el-button @click="setCron">赋值</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const cron = ref('');

  const setCron = () => {
    cron.value = '0 * * * * ?';
  };
</script>
