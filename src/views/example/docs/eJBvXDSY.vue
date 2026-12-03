<template>
  <div style="padding: 12px">
    <ele-copyable :locale="locale">This is a copyable text.</ele-copyable>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 修改默认文本
  const locale = ref({
    copy: '点击可以复制哦~',
    copied: '已经复制 Ok 啦~'
  });
</script>
