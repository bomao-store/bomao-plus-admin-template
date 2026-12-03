<template>
  <div style="padding: 12px">
    <ele-bar-code :value="text" tag="svg" :options="options" />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const text = ref('1234567890128');

  const options = reactive({
    height: 60,
    fontSize: 14,
    format: 'EAN13'
  });
</script>
