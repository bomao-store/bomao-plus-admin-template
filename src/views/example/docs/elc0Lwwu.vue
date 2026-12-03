<template>
  <div style="padding: 12px">
    <common-upload v-model="images" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  // 引入二次封装的上传组件
  import CommonUpload from '@/components/CommonUpload/index.vue';

  // 已上传数据, 可赋初始值用于回显
  const images = ref([
    {
      key: 1,
      name: 'c184eef391ae48dba87e3057e70238fb.jpg',
      url: 'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
      status: 'done'
    },
    {
      key: 2,
      name: 'WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      url: 'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
      status: 'done'
    }
  ]);
</script>
