<template>
  <div style="padding: 12px">
    <el-button @click="openFilePicker">打开文件选择器</el-button>
    <!-- 文件选择器 -->
    <file-picker v-model="showFilePicker" @done="handleFilePickerDone" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import FilePicker from '@/components/FilePicker/index.vue';

  const showFilePicker = ref(false);

  const openFilePicker = () => {
    showFilePicker.value = true;
  };

  /** 文件选择器选择完成事件 */
  const handleFilePickerDone = (files) => {
    showFilePicker.value = false;
    console.log(files);
  };
</script>
