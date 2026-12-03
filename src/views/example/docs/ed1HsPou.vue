<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开抽屉</el-button>
  </div>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  const { openModal } = useModal();

  const handleClick = () => {
    openModal({
      type: 'drawer',
      // 设置抽屉组件 ele-drawer 的属性
      props: {
        title: '抽屉标题',
        size: 380
      },
      // 设置抽屉内容组件
      asyncComponent: () => import('./ed1HsPou/demo.vue')
    });
  };
</script>
