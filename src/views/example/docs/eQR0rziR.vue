<template>
  <div style="padding: 12px">
    <ele-menus
      mode="horizontal"
      :items="items"
      :default-active="active"
      :ellipsis-props="{
        icon: SwitchFilled,
        iconProps: { color: 'red', style: { fontSize: '16px' } },
        iconStyle: { transform: 'scale(0.88)' }
      }"
    />
  </div>
</template>

<script setup>
  import { ref, shallowRef } from 'vue';
  import {
    Setting,
    Calendar,
    Link,
    User,
    SwitchFilled
  } from '@element-plus/icons-vue';

  const active = ref('1-1');

  const items = shallowRef([
    {
      index: '1',
      title: '系统管理',
      icon: Setting,
      children: [
        {
          index: '1-1',
          title: '用户管理'
        },
        {
          index: '1-2',
          title: '角色管理',
          badge: { value: 1 }
        }
      ]
    },
    {
      index: '2',
      title: '日志管理',
      icon: Calendar,
      iconStyle: { transform: 'scale(0.88)' },
      badge: { value: 'New', type: 'warning' },
      children: [
        {
          index: '2-1',
          title: '登录日志',
          icon: Link
        }
      ]
    },
    {
      index: '4',
      title: '个人中心',
      icon: User,
      iconProps: { style: { color: 'red' } },
      badge: { value: 100 }
    }
  ]);
</script>
