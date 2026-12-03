<template>
  <div style="padding: 16px">
    <img :src="avatar" @click="visible = true" />
    <ele-cropper-modal
      v-model="visible"
      :src="avatar"
      :aspect-ratio="1"
      :modal-props="{ destroyOnClose: true }"
      @done="handleDone"
      :beforeUploadClick="handleBeforeUploadClick"
    />
    <!-- 文件选择器组件 -->
    <file-picker
      title="图片选择"
      :limit="1"
      accept="image/*"
      :params="{ contentType: 'image/' }"
      v-model="showFilePicker"
      @done="handleFilePickerDone"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  // 引入文件选择器组件
  import FilePicker from '@/components/FilePicker/index.vue';

  const avatar = ref('https://cdn.eleadmin.com/20200610/avatar.jpg');

  /** 是否显示裁剪弹窗 */
  const visible = ref(false);

  /** 裁剪完成回调 */
  const handleDone = (res) => {
    avatar.value = res;
    visible.value = false;
  };

  /** 裁剪弹窗上传按钮回调 */
  let currentCropperCallback = null;

  /** 裁剪弹窗上传按钮点击打开文件选择弹窗 */
  const handleBeforeUploadClick = (_e, onResult) => {
    // onResult 用于回调选择的图片, 要在 FilePicker 选择后调用并传递选择的图片
    currentCropperCallback = onResult;
    showFilePicker.value = true;
    return false;
  };

  /** 是否打开文件选择弹窗 */
  const showFilePicker = ref(false);

  /** 文件选择弹窗选择完成事件 */
  const handleFilePickerDone = (files) => {
    showFilePicker.value = false;
    if (files.length && files[0].url && currentCropperCallback != null) {
      // 参数一是图片的地址, 参数二是图片的类型(用于避免 png 类型裁剪后变 jpeg 的问题)
      currentCropperCallback(files[0].url, files[0].contentType);
      currentCropperCallback = null;
    }
  };
</script>
