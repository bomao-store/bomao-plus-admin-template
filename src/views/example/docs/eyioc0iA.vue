<template>
  <div style="padding: 12px">
    <div ref="divRef" style="background: #fff">
      <div>EleAdmin</div>
      <el-button @click="toggleFullscreen()">全屏切换</el-button>
    </div>
    <div>Hello</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import {
    requestFullscreen,
    checkFullscreen,
    exitFullscreen
  } from 'ele-admin-plus';

  const divRef = ref(null);

  const toggleFullscreen = () => {
    if (checkFullscreen()) {
      exitFullscreen();
    } else {
      requestFullscreen(divRef.value); // 不传参数就是整个页面全屏
    }
  };
</script>
