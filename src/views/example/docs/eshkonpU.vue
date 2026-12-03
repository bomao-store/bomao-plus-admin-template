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
    <template #tabTitle="{ label, item }">
      <el-icon
        :size="16"
        style="vertical-align: -3px"
        v-bind="item.meta?.props?.iconProps || {}"
      >
        <component
          :is="getTabIcon(item)"
          :style="item.meta?.props?.iconStyle"
        />
      </el-icon>
      <span style="padding-left: 6px">{{ label }}</span>
    </template>
    <!-- 如果开启了 fixedHome 属性主页页签是通过单独的 tabHome 插槽自定义的 -->
    <template #tabHome>
      <el-icon :size="16" style="vertical-align: -3px">
        <House />
      </el-icon>
      <span style="padding-left: 6px">主页</span>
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
  //import { House } from '@element-plus/icons-vue';
  import { HomeOutlined as House } from 'ele-admin-plus/es/icons';
  import {
    LayoutTool,
    mapTree,
    findTree,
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

  function getTabIcon(item) {
    return (
      findTree(docsMenus.value, (m) => m.path === item.name)?.meta?.icon ||
      'IconProLinkOutlined'
    );
  }

  const docHashPath = '/docs/eshkonpU';

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });
</script>

<!-- <script>
  // 这里图标与菜单处理的方式一致, 如果需要用图片形式的图标参考上节文档
  import * as MenuIcons from '@/layout/menu-icons';

  export default { components: MenuIcons };
  // v1.3.0版本开始已经默认全局安装图标, 这里就无需引入图标,
  // 如果追求打包体积优化, 可移除全局安装的形式, 并在这里只引入用到的图标
</script> -->
