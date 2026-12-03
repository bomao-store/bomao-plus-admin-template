<template>
  <div style="padding: 16px 16px 0 16px">
    <byte-md-editor v-model="content" :config="config" height="600px" />
    <div style="margin-top: 16px">
      <el-button @click="setContent">修改内容</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';

  // 编辑器内容, 双向绑定
  const content = ref('');

  // 配置
  const config = reactive({});

  /* 修改编辑器内容 */
  const setContent = () => {
    content.value = '**EleAdminPro后台管理模板**';
  };
</script>
