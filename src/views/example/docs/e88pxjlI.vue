<template>
  <div style="padding: 16px">
    <!-- canvas 渲染 -->
    <div style="margin: 0 0 8px 0">canvas 渲染:</div>
    <ele-qr-code :value="text" :size="120" />
    <!-- img 渲染, v1.2.1新增 -->
    <div style="margin: 8px 0">img 渲染:</div>
    <ele-qr-code :value="text" :size="120" tag="img" />
    <!-- svg 渲染, v1.2.1新增 -->
    <div style="margin: 8px 0">svg 渲染:</div>
    <ele-qr-code :value="text" :size="120" tag="svg" />
    <div style="margin: 8px 0">EleQrCodeSvg:</div>
    <!-- svg 渲染也可以直接使用 EleQrCodeSvg 组件(与 EleQrCode 属性一致) -->
    <ele-qr-code-svg :value="text" :size="120" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const text = ref('https://eleadmin.com');
</script>
