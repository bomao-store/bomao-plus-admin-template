<template>
  <div style="padding: 12px">
    <el-button @click="showLoading">打开加载框</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useMessage } from 'ele-admin-plus';

  const message = useMessage();

  const progress = ref(0);

  const showLoading = () => {
    progress.value = 0;
    const loading = message.loading({
      message: () => `正在导入......${progress.value}`,
      plain: true,
      mask: true,
      centered: true
    });

    const timer = setInterval(() => {
      progress.value += 5;
      if (progress.value >= 100) {
        loading.close();
        clearInterval(timer);
      }
    }, 100);
  };
</script>
