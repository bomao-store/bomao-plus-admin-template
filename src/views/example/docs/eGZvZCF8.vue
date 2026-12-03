<template>
  <ele-pro-layout
    :menus="[{ path: '/docs/eGZvZCF8', meta: { title: '示例' } }]"
    :tabs="[]"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
  >
    <ele-page>
      <div v-for="index in 38" :key="index">内容</div>
    </ele-page>
    <!-- 实际项目一般这里为路由出口, 上面代码为内容页面的 -->
    <!-- <router-view /> -->
    <template #footer>
      <div
        style="
          padding: 16px 0;
          text-align: center;
          position: sticky;
          bottom: 0;
          background: #fff;
          z-index: 9999;
        "
      >
        <span>我是页脚&emsp;</span>
        <span>我是页脚</span>
      </div>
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
  import { ref } from 'vue';
  import { LayoutTool } from 'ele-admin-plus';
  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@/components/icons';

  const collapse = ref(false);
</script>
