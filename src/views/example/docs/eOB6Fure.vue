<template>
  <div style="padding: 12px">
    <!-- 加 maxHeight 和 minHeight 为 100% 才可以适应弹窗的全屏和拉伸 -->
    <ele-modal
      :maxable="true"
      :resizable="true"
      :body-style="{
        overflow: 'auto',
        height: '200px',
        maxHeight: '100%',
        minHeight: '100%'
      }"
      :width="460"
      v-model="visible"
      title="标题"
    >
      <div style="padding: 40px 0">内容</div>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary">确定</el-button>
      </template>
    </ele-modal>
    <el-button @click="visible = true">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const visible = ref(false);
</script>
