<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
  </div>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  const { openModal } = useModal();

  const handleClick = () => {
    const url = 'https://eleadmin.com';
    openModal({
      props: {
        title: '弹窗标题',
        width: 980,
        height: 600,
        bodyStyle: { height: '100%', padding: 0 },
        style: { overflow: 'hidden' }
      },
      component: {
        template: `<iframe src="${url}" style="width:100%;height:100%;border:none;display:block;"></iframe>`
      }
    });
  };
</script>
