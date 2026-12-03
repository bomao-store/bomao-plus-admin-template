<!-- 要注意是通过 `items` 属性配置标签页数据而不再是用默认插槽写 ElTabPane 组件 -->
<template>
  <div style="padding: 12px">
    <ele-tabs
      v-model="active"
      :items="[
        { name: 'user', label: '用户管理' },
        { name: 'role', label: '角色管理' }
      ]"
    >
      <!-- 通过标签页数据的 name 作为插槽名渲染每个标签的内容, 插槽还会传递 item 参数 -->
      <template #user>
        <div style="padding: 20px 0">User</div>
      </template>
      <template #role="{ item }">
        <div style="padding: 20px 0">Role - {{ item.label }}</div>
      </template>
    </ele-tabs>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref('user');
</script>
