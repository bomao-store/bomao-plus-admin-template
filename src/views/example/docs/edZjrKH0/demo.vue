<template>
  <ele-modal :resizable="true" v-bind="modalProps">
    <div>我是弹窗内容</div>
    <div>接收到的数据: {{ userInfo?.username }}</div>
    <template #footer>
      <span>底栏底栏底栏</span>
      <el-button @click="closeModal()">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </ele-modal>
</template>

<script setup>
  import { useModal } from 'ele-admin-plus';

  defineProps({
    userInfo: Object
  });

  const emit = defineEmits(['done']);

  const { modalProps, closeModal } = useModal();

  const handleSave = () => {
    emit('done');
    closeModal();
  };
</script>
