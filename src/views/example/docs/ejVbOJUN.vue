<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabRemove="removePageTab"
    @tabClick="handleTabClick"
    :tab-context-menu="true"
    :tab-context-menus="getContextMenus"
    @tabContextMenu="onTabContextMenu"
  >
    <router-view v-slot="{ route, Component }">
      <component :key="route.path" :is="Component" />
    </router-view>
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
<!-- v1.1.0之前是通过插槽配置右键菜单, 建议通过 tabContextMenus 属性配置 -->

<script setup>
  import { computed } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useUserStore } from '@/store/modules/user';
  import { useTabStore } from '@/store/modules/tab';
  import { useThemeStore } from '@/store/modules/theme';
  import { usePageTab } from '@/utils/use-page-tab';
  import { useRouter } from 'vue-router';
  import { LayoutTool, mapTree, isExternalLink } from 'ele-admin-plus';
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

  /* 页签右键菜单点击事件 */
  const onTabContextMenu = (option) => {
    const { command, key, item, active } = option;
    if (command === 'reload') {
      console.log('点击了刷新');
    } else if (command === 'close') {
      console.log('点击了关闭当前');
    } else if (command === 'all') {
      console.log('点击了关闭全部');
    }
    console.log({ command, key, item, active });
    // 虽然插槽参数 item 格式会被处理, 但是事件这里 item 就是 tabs 属性传的格式
  };

  // 还可以使用方法让每个页签的右键菜单显示不同的数据
  // 上面模板使用 :tab-context-menus="getContextMenus"
  const getContextMenus = (item) => {
    console.log(item);
    // item 即 EleTabs 的 items 属性对应的每一项数据
    const menus = [
      { title: '关闭当前', command: 'close' },
      { title: '关闭其他', command: 'other' }
    ];
    // 例如让用户管理的右键菜单多一个"刷新"
    if (item?.name === '/docs/ejVbOJUN/system/user') {
      menus.push({ title: '刷新', command: 'reload' });
    }
    return menus;
  };

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `/docs/ejVbOJUN${m.path}`
      };
    });
  });
</script>
