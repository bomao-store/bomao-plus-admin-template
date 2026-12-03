<template>
  <ele-pro-layout
    :menus="menus"
    v-model:collapse="collapse"
    :tab-bar="false"
    :breadcrumb="false"
    :menuScrollToActive="false"
  >
    <template #left>
      <layout-tool @click="collapse = !collapse">
        <el-icon style="transform: scale(1.4)">
          <Expand v-if="collapse" />
          <Fold v-else />
        </el-icon>
      </layout-tool>
    </template>
    <router-view />
  </ele-pro-layout>
</template>

<script setup>
  import { ref, shallowRef } from 'vue';
  import { LayoutTool } from 'ele-admin-plus';
  import { Setting, User, House, Fold, Expand } from '@element-plus/icons-vue';

  const collapse = ref(false);

  const menus = shallowRef([
    {
      path: '/docs/ehLa05ct/dashboard/workplace',
      meta: {
        title: '首页',
        icon: House
      }
    },
    {
      path: '/docs/ehLa05ct/system',
      meta: {
        title: '系统管理',
        icon: Setting,
        props: { badge: { value: 'New' } }
      },
      children: [
        {
          path: '/docs/ehLa05ct/system/user',
          meta: {
            title: '用户管理',
            icon: User
          }
        }
      ]
    }
  ]);
</script>
