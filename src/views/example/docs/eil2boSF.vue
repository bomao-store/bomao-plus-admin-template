<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown
      :items="items"
      :icon-props="{ size: 15 }"
      @command="onMenuClick"
    >
      <el-button>Hover me</el-button>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { shallowRef } from 'vue';
  import { EditOutlined, DeleteOutlined } from '@/components/icons';

  const items = shallowRef([
    {
      title: '修改用户',
      command: 'edit',
      icon: EditOutlined
    },
    {
      title: '删除用户',
      command: 'del',
      icon: DeleteOutlined
    }
  ]);

  const onMenuClick = (command) => {
    console.log(command);
  };
</script>
