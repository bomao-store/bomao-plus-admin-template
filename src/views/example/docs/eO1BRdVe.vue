<template>
  <div style="padding: 12px">
    <ele-copyable
      :icon="CopyDocument"
      :icon-props="{ style: { color: 'red' } }"
      :icon-style="{ transform: 'scale(0.88)' }"
      :copied-icon="CircleCheck"
    >
      This is a copyable text.
    </ele-copyable>
  </div>
</template>

<script setup>
  import { CopyDocument, CircleCheck } from '@element-plus/icons-vue';
</script>
