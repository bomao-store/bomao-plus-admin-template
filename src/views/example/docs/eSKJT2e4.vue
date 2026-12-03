<template>
  <div style="padding: 12px">
    <ele-modal
      :width="460"
      title="弹窗"
      v-model="visible"
      :resizable="true"
      :resize-icon-style="{ zIndex: 200 }"
    >
      <div style="padding: 40px 0 60px 0">内容</div>
    </ele-modal>
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const visible = ref(false);
</script>
