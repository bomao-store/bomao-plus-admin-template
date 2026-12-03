<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
  </div>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  const { openModal } = useModal();

  const handleClick = () => {
    openModal({
      custom: true, // 增加 custom: true
      props: {
        title: '弹窗标题',
        width: 460
      },
      // 设置弹窗内容组件, custom: true 时内容组件要包含 ele-modal
      asyncComponent: () => import('./eI8aWbdg/demo.vue')
    });
  };
</script>
