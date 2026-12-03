<template>
  <pro-crud-builder v-model="config" style="height: 760px" />
</template>

<script setup>
  import { ref } from 'vue';
  import ProCrudBuilder from '@/components/ProCrudBuilder/index.vue';

  /** 配置数据(即 ProCrud 的属性) */
  const config = ref({});
  // 使用非常的简单, 只需要 v-model 即可, 配置后数据会实时更新
</script>
