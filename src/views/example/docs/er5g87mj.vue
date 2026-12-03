<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      @upload="handleUpload"
      @remove="handleRemove"
    >
      <template #icon>
        <div style="line-height: 1">
          <el-icon class="ele-upload-icon">
            <upload-filled />
          </el-icon>
          <div style="color: #999; font-size: 12px; margin-top: 4px"
            >请点击上传</div
          >
        </div>
      </template>
    </ele-upload-list>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { UploadFilled } from '@element-plus/icons-vue';

  const images = ref([]);

  /** 上传事件 */
  const handleUpload = (item) => {
    images.value.push({ ...item });
  };

  /** 删除事件 */
  const handleRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };
</script>
