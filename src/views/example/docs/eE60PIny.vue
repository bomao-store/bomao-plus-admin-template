<template>
  <div>
    <ele-menus
      mode="horizontal"
      :items="menuItems"
      :default-active="menuActive"
      :ellipsis-props="{ hideTimeout: 800 }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const menuActive = ref('3-1');

  const menuItems = ref([
    {
      index: '3',
      title: '订单管理',
      hideTimeout: 450,
      children: [
        {
          index: '3-1',
          title: '订单查询'
        },
        {
          index: '3-3',
          title: '订单报表',
          hideTimeout: 100,
          children: [
            {
              index: '3-3-1',
              title: '日报表'
            },
            {
              index: '3-3-3',
              title: '月报表'
            }
          ]
        }
      ]
    }
  ]);
</script>
