<template>
  <div style="padding: 20px">
    <el-button @click="showMessage">success</el-button>
    <el-button @click="showMessage2">限制在主体区域展示</el-button>
  </div>
</template>

<script setup>
  import { useMessage } from 'ele-admin-plus';

  const message = useMessage();
  /*
      // 还可以设置局部的全局参数, 还支持在 ele-config-provider 中设置全局参数
      const message = useMessage({
          inner: true,
          mask: true,
          centered: true,
          plain: true,
          offset: 100
      });
      */

  const showMessage = () => {
    message.success('这是一条成功的提示');

    // 设置更多参数
    message.success({
      message: '这是一条成功的提示',
      showClose: true,
      plain: true
    });
  };

  const showMessage2 = () => {
    message.success({
      type: 'success',
      message: '这是一条成功的提示',
      // 这些参数在全局参数中配置后就可以不用每个调用都写了
      inner: true, // 限制在主体区域展示
      plain: true
    });
  };
</script>
