<template>
  <ele-file-list
    :data="data"
    :context-menus="getContextMenus"
    @itemContextMenu="onCtxMenuClick"
  />
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    {
      key: 1,
      name: 'avatar.jpg',
      url: 'http://v2.eleadmin.com/api/file/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      thumbnail:
        'http://v2.eleadmin.com/api/file/thumbnail/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      length: '12.5KB',
      updateTime: '2022-07-22 16:08:31',
      isDirectory: false
    }
  ]);

  const onCtxMenuClick = ({ key, item }) => {
    console.log(item);
    if (key === 'download') {
      console.log('点击了下载');
    } else if (key === 'remove') {
      console.log('点击了删除');
    } else if (key === 'preview') {
      console.log('点击了预览');
    }
  };

  // 还可以使用方法让每个页签的右键菜单显示不同的数据
  // 上面模板使用 :context-menus="getContextMenus"
  const getContextMenus = (item) => {
    // item 即属性 data 对应的每一项数据
    const menus = [
      { title: '下载', command: 'download' },
      { title: '删除', command: 'remove' }
    ];
    if (item.name === 'avatar.jpg') {
      menus.push({ title: '预览', command: 'preview' });
    }
    return menus;
  };
</script>
