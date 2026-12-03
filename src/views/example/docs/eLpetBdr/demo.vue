<template>
  <div>
    <div>我是弹窗内容</div>
    <div>接收到的数据: {{ userInfo?.username }}</div>
    <el-button @click="handleClick">完成</el-button>
  </div>
</template>

<script setup>
  defineProps({
    userInfo: Object
  });

  const emit = defineEmits(['done']);

  const handleClick = () => {
    emit('done');
  };
</script>
