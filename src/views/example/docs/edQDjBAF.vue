<template>
  <ele-admin-layout
    :sidebar-menus="sidebarMenus"
    :sidebar-active="sidebarActive"
    :fixed-body="true"
    :tab-bar="false"
    :breadcrumb="false"
    sidebar-style="light"
    v-model:collapse="collapse"
    style="height: 100vh; height: 100dvh"
  >
    <!-- logo -->
    <template #logo>
      <img src="@/assets/logo.svg" />
    </template>
    <template #logoTitle>
      <h1>EleAdminPlus</h1>
    </template>
    <!-- 顶栏左侧操作按钮 -->
    <template #left>
      <layout-tool @click="collapse = !collapse">
        <el-icon style="transform: scale(1.14)">
          <MenuUnfoldOutlined v-if="collapse" />
          <MenuFoldOutlined v-else />
        </el-icon>
      </layout-tool>
    </template>
    <!-- 顶栏右侧操作按钮 -->
    <template #right>
      <layout-tool>
        <el-icon style="transform: scale(1.17)">
          <BellOutlined />
        </el-icon>
      </layout-tool>
      <layout-tool style="padding-left: 4px; padding-right: 4px">
        <img
          :style="{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            marginRight: '6px'
          }"
          src="https://cdn.eleadmin.com/20200610/avatar.jpg"
        />
        <div>用户名</div>
        <el-icon :size="13" style="margin: 0 0 0 2px">
          <ArrowDown />
        </el-icon>
      </layout-tool>
    </template>
    <!-- 内容 -->
    <div :style="{ flex: 'auto', padding: '12px' }">
      <ele-card>内容内容内容</ele-card>
    </div>
    <div style="padding: 4px 0 16px 0; text-align: center">
      页脚页脚&emsp;页脚页脚&emsp;页脚页脚
    </div>
  </ele-admin-layout>
</template>

<script setup>
  import { ref, markRaw } from 'vue';
  import { LayoutTool } from 'ele-admin-plus';
  import {
    HomeFilled,
    VideoCameraFilled,
    WalletFilled,
    Promotion
  } from '@element-plus/icons-vue';
  import {
    BellOutlined,
    ArrowDown,
    MenuFoldOutlined,
    MenuUnfoldOutlined
  } from '@/components/icons';
  // 注意 EleAdminLayout 的各个菜单数据格式都是与 EleMenus 组件一致, 与 EleProLayout 不一致
  /** 侧栏数据 */
  const sidebarMenus = ref([
    {
      index: '/home',
      title: '首页',
      icon: markRaw(HomeFilled)
    },
    {
      index: '/creater',
      title: '创作中心',
      icon: markRaw(Promotion),
      children: [
        {
          index: '/product',
          title: '我的作品',
          icon: markRaw(VideoCameraFilled)
        },
        {
          index: '/income',
          title: '作品收益',
          icon: markRaw(WalletFilled)
        }
      ]
    }
  ]);

  /** 侧栏选中 */
  const sidebarActive = ref('/home');

  /** 侧栏是否折叠 */
  const collapse = ref(false);
</script>
