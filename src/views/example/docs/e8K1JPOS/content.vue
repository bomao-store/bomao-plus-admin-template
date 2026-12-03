<template>
  <div style="padding: 20px">
    <el-button @click="showMessageBox">打开消息弹出框</el-button>
    <el-button @click="showMessageBox2">限制在主体区域展示</el-button>
  </div>
</template>

<script setup>
  import { useMessageBox } from 'ele-admin-plus';

  const messageBox = useMessageBox();
  /*
      // 还可以设置局部的全局参数, 还支持在 ele-config-provider 中设置全局参数
      const messageBox = useMessageBox({
          inner: true,
          draggable: true,
          closeOnClickModal: false
      });
      */

  const showMessageBox = () => {
    messageBox
      .confirm(
        '您的专业版会员还有 6 天到期，请及时续费，以免影响正常使用！',
        '到期提醒',
        {
          type: 'warning',
          cancelButtonText: '下次再说',
          confirmButtonText: '前往续费'
        }
      )
      .then(() => {
        console.log('点击了前往续费');
      })
      .catch(() => {});
  };

  const showMessageBox2 = () => {
    messageBox
      .confirm(
        '您的专业版会员还有 6 天到期，请及时续费，以免影响正常使用！',
        '到期提醒',
        {
          type: 'warning',
          cancelButtonText: '下次再说',
          confirmButtonText: '前往续费',
          inner: true // 限制在主体区域展示
        }
      )
      .then(() => {
        console.log('点击了前往续费');
      })
      .catch(() => {});
  };
</script>
