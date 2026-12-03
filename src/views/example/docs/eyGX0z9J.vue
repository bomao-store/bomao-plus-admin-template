<template>
  <ele-viewer
    src="https://cdn.eleadmin.com/20200610/pECHMJU.webp"
    :markers="markers"
    style="height: 520px"
    @contentClick="handleContentClick"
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
    { key: 1, x: 455, y: 328, fixed: true, text: '标记一' },
    { key: 2, x: 142, y: 808, fixed: true, text: '标记二' }
  ]);

  /** 在点击的位置添加标记点 */
  const handleContentClick = (e) => {
    const x = e.offsetX;
    const y = e.offsetY;
    markers.value.push({
      key: Date.now(),
      x,
      y,
      fixed: true,
      text: `标记${markers.value.length + 1}`
    });
  };
</script>
