<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown trigger="contextmenu" :items="items" @command="onMenuClick">
      <el-button>Right click me</el-button>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { shallowRef } from 'vue';
  import { EditPen, Rank, Delete } from '@element-plus/icons-vue';

  const items = shallowRef([
    { title: '打开', command: 'open' },
    {
      title: '重命名',
      command: 'edit',
      icon: EditPen,
      iconStyle: { transform: 'scale(1.02)' },
      divided: true
    },
    {
      title: '移动到',
      command: 'move',
      icon: Rank,
      iconProps: { style: { transform: 'scale(1.02)' } }
    },
    {
      title: '删除',
      command: 'remove',
      icon: Delete,
      divided: true,
      danger: true
    }
  ]);

  const onMenuClick = (command) => {
    console.log(command);
  };
</script>
