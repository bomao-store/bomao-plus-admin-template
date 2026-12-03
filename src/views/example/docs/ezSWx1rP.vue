<template>
  <div>
    <ele-viewer
      ref="viewerRef"
      src="https://cdn.eleadmin.com/20200610/pECHMJU.webp"
      style="height: 520px"
    />
    <div style="margin-top: 16px; padding: 0 16px">
      <el-button @click="handleCallViewer('zoomIn')">放大</el-button>
      <el-button @click="handleCallViewer('zoomOut')">缩小</el-button>
      <el-button @click="handleCallViewer('rotateLeft')">向左旋转</el-button>
      <el-button @click="handleCallViewer('rotateRight')">向右旋转</el-button>
      <el-button @click="handleCallViewer('autoIntoView')"
        >自适应缩放</el-button
      >
      <el-button @click="handleCallViewer('reset')">重置</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  /** 查看器组件 */
  const viewerRef = ref(null);

  /** 调用查看器组件方法 */
  const handleCallViewer = (methodName) => {
    if (viewerRef.value) {
      viewerRef.value[methodName]();
    }
  };
</script>
