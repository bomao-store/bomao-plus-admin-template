<template>
  <div style="padding: 12px">
    <el-button @click="showMessage">success</el-button>
    <el-button @click="showMessage2">warning</el-button>
    <el-button @click="showMessage3">error</el-button>
    <el-button @click="showMessage4">info</el-button>
  </div>
</template>

<script setup>
  import { EleMessage } from 'ele-admin-plus';
  // 还要引入 EleMessage 的样式(如果已全局安装或插件自动按需引入可不写)
  //import 'ele-admin-plus/es/ele-app/style/message/index';

  const showMessage = () => {
    EleMessage.success('这是一条成功的提示');

    // 还可以设置其它参数, 如显示关闭按钮
    EleMessage.success({ message: '这是一条成功的提示', showClose: true });

    // 设置更多参数
    EleMessage({
      type: 'success', // 类型, warning | error | info
      message: '这是一条成功的提示',
      showClose: true, // 显示关闭按钮
      plain: true // 简约风格
    });

    // 使用原始的风格
    EleMessage({
      type: 'success',
      message: '这是一条成功的提示',
      original: true
    });

    // 使用原始的简约风格
    EleMessage({
      type: 'success',
      message: '这是一条成功的提示',
      original: 'plain' // v1.2.0新增
    });
  };

  const showMessage2 = () => {
    EleMessage.warning('这是一条警告的提示');
  };

  const showMessage3 = () => {
    EleMessage.error('这是一条错误的提示');
  };

  const showMessage4 = () => {
    EleMessage.info('这是一条普通的提示');
  };
</script>
