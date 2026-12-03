<template>
  <div style="padding: 16px">
    <ele-map-picker
      v-model="visible"
      height="100%"
      :modal-props="{
        bodyStyle: { height: '460px', minHeight: '100%', maxHeight: '100%' },
        maxable: true
      }"
    />
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const visible = ref(false);
</script>
