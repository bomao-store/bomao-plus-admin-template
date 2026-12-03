<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabRemove="removePageTab"
    @tabClick="handleTabClick"
  >
    <router-view v-slot="{ route, Component }">
      <component :key="route.path" :is="Component" />
    </router-view>
    <template #icon="{ icon }">
      <img
        v-if="menuIconUrls[`/src/assets/menu-icons/${icon}.png`]"
        :src="menuIconUrls[`/src/assets/menu-icons/${icon}.png`]"
        style="width: 22px; height: 22px; margin-right: 4px"
      />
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
  import { LayoutTool, mapTree, isExternalLink } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';
  import { useLogin } from './common/use-login.ts';
  const menuIconUrls = import.meta.glob('/src/assets/menu-icons/*.png', {
    import: 'default',
    eager: true
  });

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

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `/docs/eyEj9AeQ${m.path}`
      };
    });
  });
</script>
