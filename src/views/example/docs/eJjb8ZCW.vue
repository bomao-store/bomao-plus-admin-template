<template>
  <div style="padding: 16px">
    <!-- canvas 渲染 -->
    <div style="margin: 0 0 8px 0">canvas 渲染:</div>
    <ele-qr-code :value="text" :size="120" :image-settings="image" />
    <!-- svg 渲染 -->
    <div style="margin: 8px 0">svg 渲染:</div>
    <ele-qr-code-svg :value="text" :size="120" :image-settings="image" />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const text = ref('https://eleadmin.com');

  const image = reactive({
    src: 'https://cdn.eleadmin.com/20200610/logo-radius.png',
    width: 28,
    height: 28
  });
</script>
