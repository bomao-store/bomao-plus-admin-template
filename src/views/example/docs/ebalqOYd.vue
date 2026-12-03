<template>
  <ele-viewer
    src="https://cdn.eleadmin.com/20200610/pECHMJU.webp"
    :markers="markers"
    style="height: 520px"
  >
    <template #markerItem="{ item }">
      <div
        :style="{
          width: 0,
          height: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }"
      >
        <div
          :style="{
            color: '#fff',
            background: 'red',
            width: '30px',
            height: '30px',
            lineHeight: '30px',
            textAlign: 'center'
          }"
        >
          {{ item.text }}
        </div>
      </div>
    </template>
  </ele-viewer>
</template>

<script setup>
  import { ref } from 'vue';

  /** 标记点 */
  const markers = ref([
    { key: 1, x: 455, y: 328, fixed: true, text: '一' },
    { key: 2, x: 142, y: 808, fixed: true, text: '二' },
    { key: 3, x: 908, y: 1360, text: '三' }
  ]);
</script>
