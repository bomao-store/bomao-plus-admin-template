<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">使用渲染函数</el-button>
    <el-button @click="handleClick2">使用jsx</el-button>
  </div>
</template>

<script lang="jsx" setup>
  import { h } from 'vue';
  import { useModal } from 'ele-admin-plus';

  const { openModal } = useModal();

  const handleClick = () => {
    openModal({
      props: {
        title: '弹窗标题',
        width: 980,
        height: 600,
        bodyStyle: { height: '100%', padding: 0 },
        style: { overflow: 'hidden' }
      },
      component: h('iframe', {
        src: 'https://eleadmin.com',
        style: 'width:100%;height:100%;border:none;display:block;'
      })
    });
  };

  const handleClick2 = () => {
    const url = 'https://eleadmin.com';
    openModal({
      props: {
        title: '弹窗标题',
        width: 980,
        height: 600,
        bodyStyle: { height: '100%', padding: 0 },
        style: { overflow: 'hidden' }
      },
      component: (
        <iframe
          src={url}
          style="width:100%;height:100%;border:none;display:block;"
        ></iframe>
      )
    });
  };
</script>
