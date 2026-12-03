<template>
  <div style="position: relative; padding: 20px">
    <div
      ref="wrapRef"
      style="max-height: 320px; overflow: auto; background: #cbf3fe"
    >
      <div style="margin-bottom: 120px">内容内容内容</div>
      <div style="margin-bottom: 120px">内容内容内容</div>
      <div style="margin-bottom: 120px">内容内容内容</div>
      <div style="margin-bottom: 120px">内容内容内容</div>
      <div style="margin-bottom: 120px">内容内容内容</div>
      <div style="margin-bottom: 120px">内容内容内容</div>
    </div>
    <!-- 设置位置 -->
    <ele-backtop :target="wrapRef" :bottom="120" style="position: absolute" />
    <!-- 自定义图标 -->
    <ele-backtop :target="wrapRef" style="position: absolute">
      <el-icon>
        <CaretTop />
      </el-icon>
    </ele-backtop>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { CaretTop } from '@element-plus/icons-vue';

  const wrapRef = ref(null);
</script>
