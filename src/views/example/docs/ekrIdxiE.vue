<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown
      v-model="lang"
      :items="[
        { title: '简体中文', command: 'zh_CN' },
        { title: '繁體中文', command: 'zh_TW' },
        { title: 'English', command: 'en' }
      ]"
    >
      <template #default="{ selected }">
        <span v-if="!selected">未选中</span>
        <span v-else style="color: blue">{{ selected.title }}</span>
      </template>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const lang = ref('zh_CN');
</script>
