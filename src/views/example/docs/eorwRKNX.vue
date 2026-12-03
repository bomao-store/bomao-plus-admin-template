<template>
  <div style="padding: 12px">
    <ele-count-up :end-val="countUpVal" />
    <div style="margin-top: 16px">
      <el-button @click="updateCountUp">更新数字</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // countUp 值
  const countUpVal = ref(6317);

  // 绑定的值改变后自动以动画形式过渡到改变后的数字
  const updateCountUp = () => {
    countUpVal.value = 9600;
  };
</script>
