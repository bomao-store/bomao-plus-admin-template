<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
  </div>
</template>

<script setup>
  import { useModal, EleMessage } from 'ele-admin-plus';

  const { openModal } = useModal();

  const handleClick = () => {
    openModal({
      custom: true,
      props: {
        title: '弹窗标题',
        width: 460
      },
      asyncComponent: () => import('./edZjrKH0/demo.vue'),
      componentProps: {
        // 传递属性
        userInfo: { username: '管理员' },
        // 监听事件, 事件要 on + 事件名首字母大写, 详见 vue 渲染函数文档
        onDone: () => {
          EleMessage.success('保存成功');
        }
      }
    });
  };
</script>
