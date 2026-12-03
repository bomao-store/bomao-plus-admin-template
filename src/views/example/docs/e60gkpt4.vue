<template>
  <div style="padding: 16px">
    <div style="max-width: 360px">
      <regions-select v-model="city" placeholder="请选择省市区" />
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RegionsSelect from '@/components/RegionsSelect/index.vue';

  const city = ref([]);
</script>
