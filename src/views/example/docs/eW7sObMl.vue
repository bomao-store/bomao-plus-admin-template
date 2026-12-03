<template>
  <div style="padding: 12px">
    <ele-count-up
      ref="countUpRef"
      :end-val="countUpVal"
      :options="countUpOptions"
    />
    <div style="margin-top: 16px">
      <el-button @click="startCountUp">重新开始</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const countUpRef = ref(null);

  // 值
  const countUpVal = ref(6317);

  // 配置
  const countUpOptions = reactive({
    useEasing: true,
    useGrouping: true,
    separator: ',',
    decimal: '.',
    prefix: '',
    suffix: ''
  });

  /* 重新开始 */
  const startCountUp = () => {
    if (!countUpRef.value) {
      return;
    }
    countUpRef.value.reset();
    countUpRef.value.start();
  };
</script>
