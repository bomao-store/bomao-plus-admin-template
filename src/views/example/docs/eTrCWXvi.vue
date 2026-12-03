<template>
  <div style="padding: 12px">
    <ele-pagination
      v-model:current-page="page"
      v-model:page-size="limit"
      :total="total"
      layout="prev, pager, next"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const page = ref(1);

  const limit = ref(10);

  const total = ref(100);
</script>
