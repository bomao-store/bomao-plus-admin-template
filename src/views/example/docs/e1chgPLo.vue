<template>
  <div style="padding: 12px">
    <ele-upload-list
      :tools="true"
      v-model="images"
      @upload="handleUpload"
      @remove="handleRemove"
      @editUpload="handleEditUpload"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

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

  /** 上传事件 */
  const handleUpload = (item) => {
    images.value.push({ ...item });
    // 可以在这里使用 item 中的 file 上传到后端
  };

  /** 删除事件 */
  const handleRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };

  /** 修改时上传事件 */
  const handleEditUpload = ({ item, newItem }) => {
    // item 是点击修改按钮对应的 item 数据
    // newItem 是选择文件后返回的新的数据
    // 需要把新的数据更新到旧的数据上
    const oldItem = images.value.find((t) => t.key === item.key);
    if (oldItem) {
      oldItem.url = void 0;
      oldItem.name = newItem.name;
      oldItem.file = newItem.file;
      oldItem.progress = 0;
      // 可以在这里使用 newItem 中的 file 上传到后端
    }
  };
</script>
