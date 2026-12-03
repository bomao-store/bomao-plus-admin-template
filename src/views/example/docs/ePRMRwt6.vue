<!-- 添加 itemTrigger 属性值为 click 以及 beforeClick 监听 -->
<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabClick="handleTabClick"
    @tabRemove="removePageTab"
    item-trigger="click"
    :before-click="onBeforeClick"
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
  /** 例如实现点击 Tab 切换仍 KeepAlive 点击菜单则每次都是新页面 */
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

  const { addPageTab, removePageTab /*, reloadPageTab*/, setPageTab } =
    usePageTab();
  const route = useRoute();
  const { push, replace } = useRouter();

  const handleTabClick = (option) => {
    const { key, active, item } = option;
    const path = item?.fullPath || key;
    if (key !== active && path) {
      push(path);
    }
    // 如果需要点击页签时已是选中就刷新页签可以加如下代码
    /*
          if (key === active && path) {
              reloadPageTab({ fullPath: path });
          }
          */
  };

  /** 监听菜单点击事件 */
  const onBeforeClick = (item) => {
    // 点击的菜单项数据, 这里的数据格式是 EleMenus (5.9.2) 的 items 属性的数据格式
    console.log('item:', item);
    // 判断菜单已经打开过则调用 reloadPageTab 刷新并 return false
    /* if (tabs.value.some((t) => t.fullPath === item.index)) {
      reloadPageTab({ fullPath: item.index });
      return false;
    } */
    // return false 会阻止默认点击后的操作, 默认是通过路由的 push 跳转
    // 如果需要仅仅是再次点击选中的菜单才刷新上面代码改为这样写
    if (
      tabs.value.some((t) => t.fullPath === item.index) &&
      route.fullPath === item.index
    ) {
      reloadPageTab({ fullPath: item.index });
      return false;
    }
  };

  const docHashPath = '/docs/ePRMRwt6';
  const REDIRECT_PATH2 = docHashPath + REDIRECT_PATH;

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });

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
