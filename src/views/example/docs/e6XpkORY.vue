<template>
  <div style="padding: 16px">
    <el-button @click="openCron">打开生成器</el-button>
    <div style="margin-top: 16px">{{ cron }}</div>
    <ele-cron-builder :cron="cron" v-model="visible" @done="handleCronDone" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  /** cron 表达式 */
  const cron = ref('');

  /** 是否打开生成器 */
  const visible = ref(false);

  /** 打开生成器 */
  const openCron = () => {
    visible.value = true;
  };

  /** 生成器完成事件 */
  const handleCronDone = (result) => {
    cron.value = result;
    visible.value = false;
  };
</script>
