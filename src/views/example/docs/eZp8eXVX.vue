<template>
  <div style="max-width: 240px">
    <ele-menus mode="vertical" :items="items" :default-active="active" />
  </div>
</template>

<script setup>
  import { ref, shallowRef } from 'vue';
  import { Setting, Calendar, Link, User } from '@element-plus/icons-vue';

  const active = ref('1-1');

  const items = shallowRef([
    {
      index: '/system',
      path: '/system',
      title: '系统管理',
      icon: Setting,
      children: [
        {
          index: '/system/user',
          path: '/system/user',
          title: '用户管理'
        },
        {
          index: '/system/role',
          path: '/system/role',
          title: '角色管理',
          badge: { value: 1 }
        }
      ]
    },
    {
      index: '/iframe',
      path: '/iframe',
      title: '内嵌页面',
      icon: Calendar,
      iconStyle: { transform: 'scale(0.88)' },
      badge: { value: 'New', type: 'warning' },
      children: [
        {
          index: '/iframe/eleadmin',
          path: '/iframe/eleadmin',
          title: '官网',
          icon: Link
        },
        {
          index: '/iframe/eleadmin-doc',
          path: '/iframe/eleadmin-doc',
          title: '文档',
          icon: Link,
          // 例如内嵌页面加此属性设置在新窗口打开
          pathTarget: '_blank'
        }
      ]
    },
    {
      index: '/user/profile',
      path: '/user/profile',
      title: '个人中心',
      icon: User,
      iconProps: { style: { color: 'red' } },
      badge: { value: 100 },
      // 路由地址默认在当前页面打开, 可加此属性设置在新窗口打开
      pathTarget: '_blank'
    },
    {
      index: 'https://eleadmin.com/goods/17',
      path: 'https://eleadmin.com/goods/17',
      title: '获取授权',
      icon: Link,
      // 外链地址默认在新窗口打开, 可加此属性设置在当前页面打开
      pathTarget: '_self'
    }
  ]);
</script>
