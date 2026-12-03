<template>
  <div style="padding: 16px 16px 0 16px">
    <tinymce-editor v-model="content" :init="config" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import TinymceEditor from '@/components/TinymceEditor/index.vue';
  import request from '@/utils/request';

  const content = ref('');

  const config = ref({
    height: 520,
    images_upload_handler: (blobInfo, success, error) => {
      const file = blobInfo.blob();
      // 使用 axios 上传，实际开发这段建议写在 api 中再调用 api
      const formData = new FormData();
      formData.append('file', file, file.name);
      request
        .post('/file/upload', formData)
        .then((res) => {
          if (res.data.data && res.data.data.url) {
            success(res.data.data.url);
          } else {
            error(res.data.message);
          }
        })
        .catch((e) => {
          console.error(e);
          error(e.message);
        });
    }
  });
</script>
