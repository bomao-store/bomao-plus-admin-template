<template>
  <div style="padding: 12px">
    <ele-segmented
      v-model="active"
      :items="[
        { label: 'Daily', value: 1 },
        { label: 'Weekly', value: 2 },
        { label: 'Monthly', value: 3 }
      ]"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref(1);
</script>
