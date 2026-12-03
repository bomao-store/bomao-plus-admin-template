<template>
  <div style="padding: 12px">
    <el-button @click="handleClick">打开弹窗</el-button>
  </div>
</template>

<script lang="jsx" setup>
  import { useModal } from 'ele-admin-plus';

  const { openModal, closeModal } = useModal();

  /** 打开弹窗方法 */
  const handleClick = () => {
    const modalId = openModal({
      props: { width: 460 },
      component: <div>我是弹窗内容</div>,
      slots: {
        header: () => <div style="color: red;">我是弹窗标题</div>,
        footer: () => (
          <>
            <el-button onClick={() => closeModal(modalId)}>取消</el-button>
            <el-button type="primary">保存</el-button>
          </>
        )
      }
    });
  };
</script>
