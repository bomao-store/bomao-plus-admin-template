<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown :items="items">
      <el-button>Admin</el-button>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { shallowRef } from 'vue';
  import { User, Key, SwitchButton } from '@element-plus/icons-vue';

  // 如果没有图标(组件类型)可以使用 ref
  const items = shallowRef([
    { title: '个人中心', command: 'profile', icon: User },
    { title: '修改密码', command: 'password', icon: Key },
    { title: '退出登录', command: 'logout', icon: SwitchButton, divided: true }
  ]);
</script>
