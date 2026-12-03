<template>
  <ele-pro-layout :menus="menus" :tab-bar="false" v-model:collapse="collapse">
    <router-view />
    <template #left>
      <layout-tool @click="collapse = !collapse">
        <el-icon style="transform: scale(1.14)">
          <MenuUnfoldOutlined v-if="collapse" />
          <MenuFoldOutlined v-else />
        </el-icon>
      </layout-tool>
    </template>
  </ele-pro-layout>
</template>

<script setup>
  import { shallowRef, ref } from 'vue';
  import { Setting, User } from '@element-plus/icons-vue';
  import { LayoutTool } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';

  const collapse = ref(false);

  const menus = shallowRef([
    {
      path: '/docs/e3xXfOaM/dashboard/workplace',
      meta: { title: '首页', icon: User }
    },
    {
      path: '/docs/e3xXfOaM/system',
      meta: { title: '系统管理', icon: Setting },
      children: [
        {
          path: '/docs/e3xXfOaM/system/user',
          meta: { title: '用户管理', icon: User }
        },
        {
          path: '/docs/e3xXfOaM/system/role',
          meta: {
            title: '角色管理',
            icon: User,
            props: {
              // 例如设置菜单徽章数据等
              badge: { value: 1 }
            }
          }
        },
        {
          path: '/docs/e3xXfOaM/system/menu',
          meta: {
            title: '菜单管理',
            icon: User,
            // 例如设置不需要外层布局
            layout: false,
            // 例如路由地址默认在当前页面打开, 设置在新窗口打开
            props: { pathTarget: '_blank' }
          }
        }
      ]
    },
    {
      path: '/docs/e3xXfOaM/iframe',
      meta: { title: '内嵌页面', icon: User },
      children: [
        {
          path: '/docs/e3xXfOaM/iframe/eleadmin',
          meta: { title: '官网', icon: User }
        },
        {
          path: '/docs/e3xXfOaM/iframe/eleadmin-doc',
          meta: {
            title: '文档',
            icon: User,
            props: {
              // 例如内嵌页面默认在当前页面打开, 设置在新窗口打开
              pathTarget: '_blank'
            }
          }
        }
      ]
    },
    {
      path: '/docs/e3xXfOaM/user/profile',
      meta: {
        title: '个人中心',
        icon: User,
        props: {
          // 例如路由地址默认在当前页面打开, 设置在新窗口打开
          pathTarget: '_blank'
        }
      }
    },
    {
      path: 'https://eleadmin.com/goods/11',
      meta: {
        title: '获取授权',
        icon: User,
        props: {
          // 例如外链地址默认在新窗口打开, 设置在当前页面打开
          pathTarget: '_self'
        }
      }
    }
  ]);
</script>
