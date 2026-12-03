<template>
  <ele-pro-layout
    :menus="menus"
    :tab-bar="false"
    v-model:collapse="collapse"
    item-trigger="click"
    :before-click="onBeforeClick"
    :menuScrollToActive="false"
  >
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
  import { shallowRef, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { Setting, User } from '@element-plus/icons-vue';
  import { LayoutTool } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';
  //import { getMyToken } from '@/api/my-token';

  const collapse = ref(false);

  const menus = shallowRef([
    {
      path: '/docs/eoc7CwWJ/dashboard/workplace',
      meta: { title: '首页', icon: User }
    },
    {
      path: '/docs/eoc7CwWJ/system',
      meta: { title: '系统管理', icon: Setting },
      children: [
        {
          path: '/docs/eoc7CwWJ/system/user',
          meta: { title: '用户管理', icon: User }
        }
      ]
    },
    {
      path: '/docs/eoc7CwWJ/iframe/eleadmin',
      meta: { title: '这是内嵌', icon: User }
    },
    {
      path: 'https://eleadmin.com/goods/11',
      meta: { title: '这是外链', icon: User }
    }
  ]);

  const { push } = useRouter();

  const onBeforeClick = (item, e) => {
    // 点击的菜单项数据, 这里的数据格式是 EleMenus (5.9.2) 的 items 属性的数据格式
    console.log('item:', item);
    // 返回 false 会阻止默认的点击后的操作
    //return false;
    // 例如实现外链点击时先请求 token 再跳转
    if (item.index === 'https://eleadmin.com/goods/11') {
      getMyToken()
        .then((token) => {
          window.open(item.index + '?token=' + token);
        })
        .catch((e) => {
          console.error(e);
        });
      // 还可以使用 e.stopPropagation() 阻止默认选中
      e.stopPropagation();
      return false;
    }
    // 内嵌也可以阻止默认操作, 然后自己用路由 push 跳转
    if (item.index === '/docs/eoc7CwWJ/iframe/eleadmin') {
      getMyToken()
        .then((token) => {
          push('/docs/eoc7CwWJ/iframe/eleadmin?token=' + token);
        })
        .catch((e) => {
          console.error(e);
        });
      return false;
    }
  };

  async function getMyToken() {
    return 'abcdefg';
  }
</script>
