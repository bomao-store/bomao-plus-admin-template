<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabClick="handleTabClick"
    @tabRemove="removePageTab"
    :redirectPath="REDIRECT_PATH2"
  >
    <router-layout />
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
  import { useRouter, useRoute } from 'vue-router';
  import RouterLayout from '@/components/RouterLayout/index.vue';
  import { LayoutTool, mapTree, isExternalLink } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';
  import { REDIRECT_PATH } from '@/config/setting';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userStore = useUserStore();
  const tabStore = useTabStore();
  const themeStore = useThemeStore();

  const { menus } = storeToRefs(userStore);
  const { tabs } = storeToRefs(tabStore);
  const { collapse } = storeToRefs(themeStore);

  const { addPageTab, removePageTab /* , reloadPageTab */, setPageTab } =
    usePageTab();
  const { push, replace } = useRouter();

  const handleTabClick = (option) => {
    const { key, active, item } = option;
    const path = item?.fullPath || key;
    if (key !== active && path) {
      push(path);
      return;
    }
    // 添加此段代码, 表示点击的是当前选中的页签就调用刷新方法
    if (path) {
      reloadPageTab({ fullPath: path });
    }
  };

  const docHashPath = '/docs/euWulpog';
  const REDIRECT_PATH2 = docHashPath + REDIRECT_PATH;

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });

  const route = useRoute();

  const reloadPageTab = (option) => {
    if (route.path.includes(REDIRECT_PATH2)) {
      return;
    }
    if (!option || !option.fullPath) {
      // 刷新当前路由
      setPageTab({ fullPath: route.fullPath, refresh: true });
      replace({ path: REDIRECT_PATH2 + route.path, query: route.query });
    } else {
      // 刷新指定页签
      setPageTab({ fullPath: option.fullPath, refresh: true });
      replace(REDIRECT_PATH2 + option.fullPath.replace(docHashPath, ''));
    }
  };
</script>
