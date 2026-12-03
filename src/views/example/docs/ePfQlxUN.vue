<template>
  <ele-pro-layout
    :menus="menus"
    :tab-bar="false"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    :locale="locale"
    :i18n="i18n"
  >
    <div style="padding: 16px 16px 0 16px">
      <el-button @click="locale = 'zh_TW'">切换为繁体中文</el-button>
      <el-button @click="locale = 'en'">切换为英文</el-button>
    </div>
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
  import { ref } from 'vue';
  import { LayoutTool } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';

  const collapse = ref(false);

  // 菜单数据
  const menus = ref([
    {
      path: '/docs/ePfQlxUN/dashboard/workplace',
      meta: {
        title: '首页',
        lang: { zh_TW: '首頁', en: 'Home' }
      }
    },
    {
      path: '/docs/ePfQlxUN/system',
      meta: {
        title: '系统管理',
        lang: { zh_TW: '系統管理', en: 'System' }
      },
      children: [
        {
          path: '/docs/ePfQlxUN/system/user',
          meta: {
            title: '用户管理',
            lang: { zh_TW: '用戶管理', en: 'User' }
          }
        }
      ]
    }
  ]);

  // 当前语言
  const locale = ref('zh_CN');

  /* 菜单标题国际化 */
  const i18n = ({ menu, locale }) => {
    // menu 是菜单数据, locale 是传递的 locale 属性的值
    if (locale && menu && menu.meta && menu.meta.lang) {
      return menu.meta.lang[locale];
    }
  };

  // 这里演示的是把国际化语言放在菜单数据的 meta 中，你也可以使用其它方式，比如结合 i18n 插件使用 t 方法获取
</script>
