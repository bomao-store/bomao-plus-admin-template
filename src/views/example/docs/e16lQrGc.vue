<template>
  <div style="padding: 12px">
    <ele-count-up :end-val="countUpVal" :options="countUpOptions" />
    <div style="margin-top: 16px">
      <el-button @click="updateCountUp">更新数字</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const countUpVal = ref(6317.4567);

  const countUpOptions = reactive({
    decimalPlaces: 4
  });

  const updateCountUp = () => {
    countUpVal.value = 9600.6789;
  };
</script>
