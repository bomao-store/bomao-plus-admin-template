<template>
  <div style="padding: 16px 16px 0 16px">
    <tinymce-editor ref="editorRef" v-model="content" />
    <div style="margin-top: 16px">
      <el-button @click="openAlert">弹出提示框</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import TinymceEditor from '@/components/TinymceEditor/index.vue';

  const editorRef = ref(null);

  const content = ref('');

  const openAlert = () => {
    editorRef.value?.alert?.({
      title: '提示',
      content: '请选择正确的文件格式'
    });
  };
</script>
