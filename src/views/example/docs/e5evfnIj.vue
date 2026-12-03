<template>
  <pro-form-builder v-model="config" style="height: 760px" />
</template>

<script setup>
  import { ref } from 'vue';
  import ProFormBuilder from '@/components/ProFormBuilder/index.vue';

  /** 表单配置数据(即 ProForm 的属性) */
  const config = ref({});
  // 使用非常的简单, 只需要 v-model 即可, 拖拽后数据会实时更新
</script>
