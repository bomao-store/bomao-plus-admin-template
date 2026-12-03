<template>
  <ele-viewer
    src="https://cdn.eleadmin.com/20200610/pECHMJU.webp"
    :markers="markers"
    style="height: 520px"
  >
    <template #markerItem="{ item }">
      <div style="color: #fff; background: red">{{ item.text }}</div>
    </template>
  </ele-viewer>
</template>

<script setup>
  import { ref } from 'vue';

  /** 标记点 */
  const markers = ref([
    // 设置 fixed: true 不跟随缩放、旋转
    { key: 1, x: 455, y: 328, fixed: true, text: '标记一' },
    { key: 2, x: 142, y: 808, fixed: true, text: '标记二' },
    // 不设置 fixed 则会跟随缩放、旋转
    { key: 3, x: 908, y: 1360, text: '标记三' }
  ]);
</script>
