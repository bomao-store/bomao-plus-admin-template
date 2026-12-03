<template>
  <ele-viewer :markers="markers" style="height: 520px">
    <div style="width: 420px; background: green; color: #fff">
      <div style="padding: 80px 0; text-align: center">我是任意内容</div>
      <div style="padding: 80px 0; text-align: center">我是任意内容</div>
      <div style="padding: 80px 0; text-align: center">我是任意内容</div>
    </div>
    <template #markerItem="{ item }">
      <div style="color: #fff; background: red">{{ item.text }}</div>
    </template>
  </ele-viewer>
</template>

<script setup>
  import { ref } from 'vue';

  /** 标记点 */
  const markers = ref([
    { key: 1, x: 100, y: 180, fixed: true, text: '标记一' },
    { key: 2, x: 220, y: 280, fixed: true, text: '标记二' },
    { key: 3, x: 80, y: 320, text: '标记三' }
  ]);
</script>
