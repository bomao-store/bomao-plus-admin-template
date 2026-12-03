<template>
  <div style="padding: 12px">
    <el-button @click="showLoading">loading</el-button>
    <el-button @click="showLoading2">显示遮罩层</el-button>
    <el-button @click="showLoading3">设置更多参数</el-button>
  </div>
</template>

<script setup>
  import { EleMessage } from 'ele-admin-plus';

  const showLoading = () => {
    const loading = EleMessage.loading('正在加载中..');

    setTimeout(() => {
      loading.close();
    }, 3000);
  };

  /** 显示遮罩层 */
  const showLoading2 = () => {
    const loading = EleMessage.loading({ message: '正在加载中..', mask: true });

    setTimeout(() => {
      loading.close();
    }, 3000);
  };

  /** 设置更多参数 */
  const showLoading3 = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const loading = EleMessage.loading({
      message: '正在加载中..',
      mask: true,
      plain: true, // 简约风格
      centered: true, // 居中显示
      duration: 3000 // 3s后自动关闭, 默认不会自动关闭
    });

    //loading.close();
  };
</script>
