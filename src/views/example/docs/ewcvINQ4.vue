<template>
  <ele-file-list :data="data" :grid="false">
    <template #tool="{ item }">
      <ele-file-list-tool style="line-height: 1" @click="onDownload(item)">
        <el-icon style="vertical-align: -4px">
          <download />
        </el-icon>
      </ele-file-list-tool>
      <ele-file-list-tool style="line-height: 1" @click="onDelete(item)">
        <el-icon style="vertical-align: -4px">
          <delete />
        </el-icon>
      </ele-file-list-tool>
    </template>
  </ele-file-list>
</template>

<script setup>
  import { ref } from 'vue';
  import { Download, Delete } from '@element-plus/icons-vue';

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

  const onDownload = (item) => {
    console.log('点击了下载, ', item);
  };

  const onDelete = (item) => {
    console.log('点击了删除, ', item);
  };
</script>
