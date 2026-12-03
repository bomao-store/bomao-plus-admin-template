<template>
  <div style="padding: 12px">
    <ele-modal :width="460" v-model="visible" title="标题">
      <div style="height: 200px; overflow: auto; padding: 40px 0">内容</div>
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
