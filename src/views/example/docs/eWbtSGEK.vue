<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabClick="handleTabClick"
    @tabRemove="removePageTab"
  >
    <router-view v-slot="{ route, Component }">
      <component :key="route.path" :is="Component" />
    </router-view>
    <template #tabExtra="{ active }">
      <!-- 当然这里可以是任意的内容, 不一定要是一个下拉菜单 -->
      <tab-dropdown
        @menuClick="(key) => onTabDropdownMenu(key, active)"
        :items="getDropdownItems(active)"
      >
        <!-- TabDropdown 组件v1.2.1废除默认插槽, 请使用 items 属性配置菜单 -->
        <!--
                <el-dropdown-item command="close">关闭当前</el-dropdown-item>
                <el-dropdown-item command="all">关闭全部</el-dropdown-item>
                <el-dropdown-item v-if="active!='/system/user'" command="reload">刷新
                </el-dropdown-item>
                -->
      </tab-dropdown>
    </template>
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
  import { computed } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useUserStore } from '@/store/modules/user';
  import { useTabStore } from '@/store/modules/tab';
  import { useThemeStore } from '@/store/modules/theme';
  import { usePageTab } from '@/utils/use-page-tab';
  import { useRouter } from 'vue-router';
  // 这是封装的一个适配页签栏样式的下拉菜单组件, 需要手动引入使用
  // TabDropdown 组件 v1.1.0 开始通过 items 属性直接配置下拉菜单数据
  import {
    TabDropdown,
    LayoutTool,
    mapTree,
    isExternalLink
  } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userStore = useUserStore();
  const tabStore = useTabStore();
  const themeStore = useThemeStore();

  const { menus } = storeToRefs(userStore);
  const { tabs } = storeToRefs(tabStore);
  const { collapse } = storeToRefs(themeStore);

  const { addPageTab, removePageTab } = usePageTab();
  const { push } = useRouter();

  const handleTabClick = (option) => {
    const { key, active, item } = option;
    const path = item?.fullPath || key;
    if (key !== active && path) {
      push(path);
    }
  };

  /** 页签栏右侧下拉菜单点击事件 */
  const onTabDropdownMenu = (command, active) => {
    if (command === 'reload') {
      console.log('点击了刷新');
    } else if (command === 'close') {
      console.log('点击了关闭当前');
    } else if (command === 'all') {
      console.log('点击了关闭全部');
    }
    console.log('当前选中页签:', active);
  };

  /** 获取页签栏右侧下拉菜单数据 */
  const getDropdownItems = (active) => {
    console.log('active:', active);
    const items = [
      { title: '关闭当前', command: 'close' },
      { title: '关闭全部', command: 'all' }
    ];
    // 例如根据 active 返回不同的数据
    if (active !== docHashPath + '/system/user') {
      items.push({ title: '刷新', command: 'reload' });
    }
    return items;
  };

  const docHashPath = '/docs/eWbtSGEK';

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });
</script>
