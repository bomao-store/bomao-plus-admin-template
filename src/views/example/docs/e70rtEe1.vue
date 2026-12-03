<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
    <!-- 如果祖先组件没有 ele-pro-layout 或 ele-app 需要增加 ModalHolder -->
    <ModalHolder />
  </div>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  const { openModal, ModalHolder } = useModal(); // useModal 会返回 ModalHolder

  const handleClick = () => {
    openModal({
      // 设置弹窗组件 ele-modal 的属性
      props: {
        title: '弹窗标题',
        width: 800
      },
      // 设置弹窗的内容组件
      asyncComponent: () => import('./e70rtEe1/demo.vue')
    });
  };
</script>
