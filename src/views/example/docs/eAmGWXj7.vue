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
      custom: true, // 增加 custom: true
      props: {
        title: '标题标题',
        size: 380
      },
      // 设置抽屉内容组件, custom: true 时内容组件要包含 ele-drawer
      asyncComponent: () => import('./eAmGWXj7/demo.vue')
    });
  };
</script>
