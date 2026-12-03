<template>
  <div style="padding: 16px">
    <ele-cropper-modal
      v-model="visible"
      :src="avatar"
      :aspect-ratio="1"
      :modal-props="{ destroyOnClose: true }"
      :to-blob="true"
      @done="handleDone"
    />
    <img :src="avatar" @click="visible = true" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import request from '@/utils/request';

  const visible = ref(false);
  const avatar = ref('https://cdn.eleadmin.com/20200610/avatar.jpg');

  /** 裁剪完成的回调 */
  const handleDone = (blob) => {
    const formData = new FormData();
    formData.append('file', blob);
    //formData.append('file', blob, 'avatar.png');  // 参数三可以设定文件名称
    // 使用 axios 上传
    request
      .post('/file/upload', formData)
      .then((res) => {
        console.log(res);
        if (res.data.code === 0 && res.data.data.url) {
          avatar.value = res.data.data.url;
        }
        visible.value = false;
      })
      .catch((e) => {
        console.error(e);
      });
  };
</script>
