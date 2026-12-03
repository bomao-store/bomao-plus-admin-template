<template>
  <div style="padding: 16px">
    <ele-map-picker
      v-model="visible"
      :return-regions="true"
      :map-key="mapKey"
      @done="onDone"
    />
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  const mapKey = import.meta.env.VITE_MAP_KEY;

  // 是否显示地图选择弹窗
  const visible = ref(false);

  /* 地图选择后回调 */
  const onDone = (location) => {
    console.log(location);
  };
</script>
