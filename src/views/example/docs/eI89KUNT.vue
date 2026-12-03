<template>
  <div style="padding: 12px">
    <ele-upload-list v-model="images" @upload="onUpload" @remove="onRemove" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  /** 已上传数据, 可赋初始值用于回显 */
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

  /** 上传事件 */
  const onUpload = (item) => {
    images.value.push({ ...item });
    // 可以在这里使用 item 中的 file 上传到后端
  };

  /** 删除事件 */
  const onRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };
</script>
