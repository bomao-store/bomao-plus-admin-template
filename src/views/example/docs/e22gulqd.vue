<template>
  <div style="padding: 12px">
    <ele-breadcrumb :items="items">
      <template #home="{ item }">
        <el-icon
          :title="item.title"
          :size="15"
          :style="{ verticalAlign: '-2px' }"
        >
          <house />
        </el-icon>
      </template>
    </ele-breadcrumb>
  </div>
</template>

<script setup>
  import { shallowRef } from 'vue';
  import { User, Setting, House } from '@element-plus/icons-vue';

  // 也可以使用计算属性
  const items = shallowRef([
    {
      key: 'home', // key 非必须的，默认会用 title 作为 v-for 的 key
      title: '首页',
      to: '/',
      slot: 'home'
    },
    {
      key: 'system',
      title: '系统管理',
      icon: Setting,
      iconProps: {
        size: 15,
        style: { verticalAlign: '-2px', marginRight: '4px' }
      }
    },
    {
      key: 'user',
      title: '用户管理',
      icon: User,
      iconProps: {
        size: 15,
        style: { verticalAlign: '-2px', marginRight: '4px' }
      },
      iconStyle: { transform: 'scale(0.98)' }
    }
  ]);
</script>
