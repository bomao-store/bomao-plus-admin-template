<template>
  <div style="display: flex; align-items: center; padding: 12px">
    <el-icon>
      <Xxx />
    </el-icon>
    <!-- 还可以设置颜色、大小等 -->
    <el-icon style="color: red">
      <Xxx />
    </el-icon>
    <el-icon style="font-size: 36px">
      <Xxx />
    </el-icon>
  </div>
</template>

<script setup>
  const Xxx = {
    template: `<svg viewBox="0 0 48 48" fill="currentColor">
    <path d="M6 42V6L37 24Z" />
</svg>`
  };
</script>
