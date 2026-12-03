<template>
  <div style="padding: 12px">
    <ele-copyable @copy="onCopy">This is a copyable text.</ele-copyable>
  </div>
</template>

<script setup>
  const onCopy = (e) => {
    if (!e) {
      console.log('复制成功');
    } else {
      console.log('复制失败, ' + e.message);
    }
  };
</script>
