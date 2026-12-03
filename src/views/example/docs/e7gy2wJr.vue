<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown :items="items">
      <el-button>Admin</el-button>
    </ele-dropdown>
    <el-button @click="showPassword = false" style="margin-left: 20px"
      >不显示修改密码</el-button
    >
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue';
  import { User, Key, SwitchButton } from '@element-plus/icons-vue';
  import { usePermission } from '@/utils/use-permission';

  const { hasPermission } = usePermission();

  const showPassword = ref(true);

  const items = computed(() => {
    const list = [{ title: '个人中心', command: 'profile', icon: User }];
    if (showPassword.value) {
      list.push({ title: '修改密码', command: 'password', icon: Key });
    }
    list.push({
      title: '退出登录',
      command: 'logout',
      icon: SwitchButton,
      divided: true
    });
    // 例如有某个权限才显示
    if (hasPermission('sys:user:update')) {
      list.push({ title: '用户管理', command: 'user', icon: User });
    }
    return list;
  });
</script>
