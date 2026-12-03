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
      // 设置弹窗属性
      props: {
        title: '弹窗标题',
        width: 800
      },
      // 设置弹窗内容组件
      asyncComponent: () => import('./evvTDkpX/demo.vue')
    });
  };
</script>
