<template>
  <div style="padding: 12px">
    <ele-bar-code :value="text" tag="svg" :options="{ height: 60 }" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const text = ref('1234567890128');
</script>
