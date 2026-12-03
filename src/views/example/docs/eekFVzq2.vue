<template>
  <ele-pro-layout
    :menus="[{ path: '/docs/eekFVzq2', meta: { title: '示例' } }]"
    :tabs="[]"
    v-model:collapse="collapse"
    :menuScrollToActive="false"
  >
    <ele-page>
      <div>内容</div>
      <div>内容</div>
      <div>内容</div>
    </ele-page>
    <!-- 实现原理就是设置 flex: auto 即可 -->
    <!-- <div style="flex: auto;">
            <div>内容</div>
            <div>内容</div>
            <div>内容</div>
        </div> -->
    <!-- 实际项目一般这里为路由出口, 上面代码为内容页面的 -->
    <!-- <router-view /> -->
    <template #footer>
      <div style="padding: 16px 0; text-align: center">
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
