<template>
  <div style="overflow: auto">
    <ele-file-list
      :data="data"
      :grid="false"
      :columns="columns"
      style="min-width: 600px"
    >
      <template #nickname="{ item }">
        <el-tag>{{ item.nickname }}</el-tag>
      </template>
    </ele-file-list>
  </div>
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
      isDirectory: false,
      nickname: '管理员'
    }
  ]);

  const columns = ref([
    {
      title: '上传人',
      prop: 'nickname',
      slot: 'nickname',
      style: { width: '120px', flexShrink: 0 }
    },
    {
      title: '文件大小',
      prop: 'length',
      style: { width: '120px', flexShrink: 0 }
    },
    {
      title: '上传时间',
      prop: 'updateTime',
      style: { width: '180px', flexShrink: 0 }
    }
  ]);
</script>
