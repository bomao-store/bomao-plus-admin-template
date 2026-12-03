<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      accept=""
      @upload="handleUpload"
      @remove="handleRemove"
    >
      <template #thumbnail="{ item }">
        <!-- 例如选的是视频显示视频图标, 音频显示音频图标, 否则显示文件图标 -->
        <div class="ele-upload-thumbnail">
          <el-icon :size="22">
            <video-camera v-if="item.file.type.startsWith('video')" />
            <headset v-else-if="item.file.type.startsWith('audio')" />
            <Picture v-else-if="item.file.type.startsWith('image')" />
            <document v-else />
          </el-icon>
          <div>{{ item.name }}</div>
        </div>
      </template>
    </ele-upload-list>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import {
    VideoCamera,
    Headset,
    Document,
    Picture
  } from '@element-plus/icons-vue';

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
