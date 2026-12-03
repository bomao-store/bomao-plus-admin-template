<template>
  <ele-file-list
    :data="data"
    selection-type="checkbox"
    v-model:selections="selections"
    :box-choose="true"
  />
</template>

<script setup>
  import { ref } from 'vue';

  // 文件列表数据
  const data = ref([
    {
      key: 1, // 用于 v-for 的 key
      name: 'avatar.jpg', // 文件或文件夹名称
      // 文件访问地址, 非必须
      url: 'http://v2.eleadmin.com/api/file/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      // 缩略图地址, 非必须
      thumbnail:
        'http://v2.eleadmin.com/api/file/thumbnail/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      length: '12.5KB', // 文件大小, 非必须
      updateTime: '2022-07-22 16:08:31', // 修改日期, 非必须
      isDirectory: false // 是否是文件夹
    }
  ]);

  // 选中数据
  const selections = ref([]);
</script>
