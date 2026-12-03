<template>
  <div style="padding: 12px">
    <ele-tabs
      :items="items"
      v-model="active"
      type="border-card"
      :context-menu="true"
      :context-menus="getContextMenus"
      @tabContextMenu="onTabContextMenu"
    >
      <template #user>
        <div style="padding: 20px 0">User</div>
      </template>
      <template #role>
        <div style="padding: 20px 0">Role</div>
      </template>
    </ele-tabs>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const active = ref('user');

  const items = ref([
    { name: 'user', label: '用户管理' },
    { name: 'role', label: '角色管理' }
  ]);

  const onTabContextMenu = (option) => {
    const { name, command, item, active } = option; // 事件参数 name 是页签数据里面的 name
    console.log({ option, item, active }); // item 为页签数据, active 当前选中页签的 name
    if (command === 'close') {
      console.log(`点击了 ${name} 的关闭当前`);
    } else if (command === 'other') {
      console.log(`点击了 ${name} 的关闭其他`);
    }
  };

  // 还可以使用方法让每个页签的右键菜单显示不同的数据
  // 上面模板使用 :context-menus="getContextMenus"
  const getContextMenus = (item) => {
    // item 即属性 items 对应的每一项数据
    const menus = [
      { title: '关闭当前', command: 'close' },
      { title: '关闭其他', command: 'other' }
    ];
    if (item.name === 'role') {
      menus.push({ title: '关闭左侧', command: 'left' });
    }
    return menus;
  };
</script>
