<template>
  <div style="padding: 12px">
    <ele-drawer v-model="visible" title="I am the title" :size="300">
      <div>Hi, there!</div>
      <template #closeBtn>
        <el-icon>
          <circle-close-filled />
        </el-icon>
      </template>
    </ele-drawer>
    <el-button @click="onOpen">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { CircleCloseFilled } from '@element-plus/icons-vue';

  const visible = ref(false);

  const onOpen = () => {
    visible.value = true;
  };
</script>
