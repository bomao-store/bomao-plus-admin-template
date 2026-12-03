<!-- 例如修改图标大小, 修改样式设置上下间距 -->
<template>
  <div style="padding: 12px">
    <ele-data-table
      :empty-props="{
        imageSize: 120,
        style: { padding: '80px 0' }
      }"
      row-key="userId"
      :columns="columns"
      :data="data"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const data = ref([]);
</script>
