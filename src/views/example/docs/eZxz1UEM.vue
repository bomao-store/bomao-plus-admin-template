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
    <!-- Logo, 侧栏折叠时会隐藏 img 后的 h1 -->
    <!-- collapse 为侧栏是否折叠状态, sidebar 为当前是否有侧栏 -->
    <!-- v1.2.0之前的版本只有一个 logo 插槽, 里面写 logo 的图片和文字 -->
    <!--
        <template #logo="{ collapse, sidebar }">
            <img src="/src/assets/logo.svg" style="height: 30px;" />
            <h1 style="font-size: 16px;">EleAdminPlus</h1>
        </template>
        -->
    <!-- v1.2.0开始 logo 的图片和文字分两个插槽, 以实现双侧栏时也显示文字 -->
    <template #logo>
      <img src="/src/assets/logo.svg" style="height: 30px" />
    </template>
    <template #logoTitle>
      <h1 style="font-size: 16px">EleAdminPlus</h1>
    </template>
    <!-- 顶栏左侧区域 -->
    <template #left>
      <layout-tool @click="collapse = !collapse">
        <el-icon style="transform: scale(1.14)">
          <MenuUnfoldOutlined v-if="collapse" />
          <MenuFoldOutlined v-else />
        </el-icon>
      </layout-tool>
      <header-tool @click="onClick">
        <el-icon>
          <plus style="transform: scale(1.15)" />
        </el-icon>
      </header-tool>
      <header-tool @click="onClick2">
        <el-icon>
          <search />
        </el-icon>
      </header-tool>
      <!-- v1.2.0 开始建议使用 LayoutTool 代替 HeaderTool 和 SidebarTool -->
      <layout-tool @click="onClick2">
        <el-icon>
          <search />
        </el-icon>
      </layout-tool>
    </template>
    <!-- 顶栏右侧区域 -->
    <template #right>
      <header-tool @click="onClick">
        <el-icon>
          <plus style="transform: scale(1.15)" />
        </el-icon>
      </header-tool>
      <!-- v1.2.0 开始建议使用 LayoutTool 代替 HeaderTool 和 SidebarTool -->
      <layout-tool @click="onClick">
        <el-icon>
          <plus style="transform: scale(1.15)" />
        </el-icon>
      </layout-tool>
    </template>
    <!-- 侧栏顶部 -->
    <template #top>
      <sidebar-tool @click="onClick">
        <el-icon>
          <plus style="transform: scale(1.15)" />
        </el-icon>
      </sidebar-tool>
      <!-- v1.2.0 开始建议使用 LayoutTool 代替 HeaderTool 和 SidebarTool -->
      <layout-tool @click="onClick">
        <el-icon>
          <plus style="transform: scale(1.15)" />
        </el-icon>
      </layout-tool>
    </template>
    <!-- 默认插槽一般放路由出口、修改密码弹窗等, 可以随意加内容 -->
    <div
      style="
        position: fixed;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        z-index: 9999;
      "
    >
      <div
        style="color: #fff; background: #1677ff; padding: 10px; cursor: pointer"
        >设置</div
      >
      <div
        style="color: #fff; background: #f5686f; padding: 10px; cursor: pointer"
        >主题</div
      >
      <div
        style="color: #fff; background: #33cc99; padding: 10px; cursor: pointer"
        >返回</div
      >
    </div>
    <router-view v-slot="{ route, Component }">
      <component :key="route.path" :is="Component" />
    </router-view>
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
  import { Plus, Search } from '@element-plus/icons-vue';
  // 顶栏和侧栏中的图标按钮组件需要手动引入后使用
  import {
    HeaderTool,
    SidebarTool,
    LayoutTool,
    mapTree,
    isExternalLink
  } from 'ele-admin-plus';
  // v1.2.0 开始 HeaderTool 和 SidebarTool 合并为 LayoutTool , 建议使用 LayoutTool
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

  const onClick = () => {
    console.log('Hello');
  };

  const onClick2 = () => {
    console.log('Hello2');
  };

  const docHashPath = '/docs/eZxz1UEM';

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });
</script>
