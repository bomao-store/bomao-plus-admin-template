<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      @upload="handleUpload"
      @remove="handleRemove"
    >
      <template #progress="{ item }">
        <div style="text-align: center">
          <el-icon class="is-loading" :size="20">
            <loading />
          </el-icon>
          <div style="margin-top: 6px; font-size: 12px">
            {{ item.status == 'exception' ? '上传失败' : '上传中' }}
          </div>
        </div>
      </template>
    </ele-upload-list>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { Loading } from '@element-plus/icons-vue';

  const images = ref([]);

  /** 上传事件 */
  const handleUpload = (item) => {
    images.value.push({ ...item });
    const itemData = images.value.find((t) => t.key === item.key);
    itemData.status = 'uploading';
    itemData.progress = 0;
    setTimeout(() => {
      itemData.progress = 100;
      itemData.status = 'done';
    }, 3000);
  };

  /** 删除事件 */
  const handleRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };
</script>
