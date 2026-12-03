<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      :item-style="{ width: '260px', height: '160px', margin: 0 }"
      :button-style="{ width: '260px', height: '160px', margin: 0 }"
      @upload="handleUpload"
      @remove="handleRemove"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const images = ref([]);

  /** 上传事件 */
  const handleUpload = (item) => {
    images.value.push({ ...item });
    // 可以在这里使用 item 中的 file 上传到后端
  };

  /** 删除事件 */
  const handleRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };
</script>
