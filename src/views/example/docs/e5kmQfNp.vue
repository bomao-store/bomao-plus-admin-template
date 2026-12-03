<template>
  <ele-pro-layout
    :menus="docsMenus"
    :tab-bar="false"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
    :sidebar-openeds="sidebarOpeneds"
    :unique-opened="false"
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

<script setup>
  import { ref, computed } from 'vue';
  import { storeToRefs } from 'pinia';
  import { useUserStore } from '@/store/modules/user';
  //import { eachTree } from 'ele-admin-plus';
  import { LayoutTool, mapTree, isExternalLink } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userStore = useUserStore();

  const { menus } = storeToRefs(userStore);

  const sidebarOpeneds = computed(() => {
    return docsMenus.value
      .filter((d) => !!d.children?.length)
      .map((d) => d.path);
    // 上面代码只能展开第一层级菜单, 需要展开所有层级要使用 eachTree 遍历
    /*
        const openeds = [];
        eachTree(menus.value, (d) => {
            if(d.children?.length) {
                openeds.push(d.path);
            }
        });
        return openeds;
        */
  });

  const collapse = ref(false);

  const docHashPath = '/docs/e5kmQfNp';

  const docsMenus = computed(() => {
    return mapTree(menus.value, (m) => {
      return {
        ...m,
        path: isExternalLink(m.path) ? m.path : `${docHashPath}${m.path}`
      };
    });
  });
</script>
