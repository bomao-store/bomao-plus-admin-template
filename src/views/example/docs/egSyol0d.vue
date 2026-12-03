<!-- 下载的代码中集成功能较多, 下面是一个最小精简的版本, 可以更好的理解 -->
<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tabs="tabs"
    :breadcrumb="false"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    @tabAdd="addPageTab"
    @tabClick="handleTabClick"
    @tabRemove="removePageTab"
  >
    <router-layout />
    <template #left>
      <layout-tool @click="collapse = !collapse">
        <el-icon style="transform: scale(1.4)">
          <Expand v-if="collapse" />
          <Fold v-else />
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
  import { Fold, Expand } from '@element-plus/icons-vue';
  import { LayoutTool, mapTree, isExternalLink } from 'ele-admin-plus';
  /** 路由出口组件, 结合了 KeepAlive 和 Transition */
  import RouterLayout from '@/components/RouterLayout/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userStore = useUserStore();
  const tabStore = useTabStore();
  const themeStore = useThemeStore();

  /** 菜单数据和页签数据通常放在状态管理中 */
  const { menus } = storeToRefs(userStore);
  const { tabs } = storeToRefs(tabStore);
  const { collapse } = storeToRefs(themeStore);

  /** 页签添加事件关闭事件触发时更新状态管理中的页签数据 */
  const { addPageTab, removePageTab } = usePageTab();
  const { push } = useRouter();

  /** 页签点击时使用路由 push 跳转页面 */
  const handleTabClick = (option) => {
    // 判断当前路由不是点击的页签的路由才进行 push 跳转
    // 因为 vue-router 早期的版本如果已经是当前路由再 push 会报警告
    const { key, active, item } = option;
    const path = item?.fullPath || key;
    if (key !== active && path) {
      push(path);
    }
  };

  // 菜单和页签的数据也可以不用 pinia 状态管理, 可以直接用 ref 数组,
  // tabAdd 事件数组 push 页签数据, tabRemove 事件数组 splice 删除页签数据,
  // 实际项目菜单数据是在路由守卫中请求接口获取的, 页签数据在 KeepAlive 中也用到了,
  // usePageTab 中也需要操作页签数据, 所以下载的代码是放在 pinia 中方便多个位置使用

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `/docs/egSyol0d${m.path}`
      };
    });
  });
</script>
