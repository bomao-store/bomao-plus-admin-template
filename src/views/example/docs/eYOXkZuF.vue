<template>
  <div style="padding: 16px 16px 0 16px">
    <tinymce-editor v-model="content" :init="{ height: 520 }" />
    <div style="margin-top: 16px">
      <el-button @click="setContent">修改内容</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import TinymceEditor from '@/components/TinymceEditor/index.vue';

  const content = ref('');

  /* 修改编辑器内容 */
  const setContent = () => {
    content.value = '<div style="color: blue;">Ele Admin Plus</div>';
  };
</script>
