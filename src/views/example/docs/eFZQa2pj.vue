<template>
  <div style="padding: 16px 16px 0 16px">
    <byte-md-editor v-model="content" :config="config" height="600px" />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';
  // 上传文件的接口
  import { uploadFile } from '@/api/system/file';

  // 编辑器内容, 双向绑定
  const content = ref('');

  // 配置
  const config = reactive({
    // uploadImages 方法需要返回一个 Promise
    uploadImages: (files) => {
      return Promise.all(
        files.map((file) => {
          return new Promise((resolve, reject) => {
            uploadFile(file)
              .then((res) => {
                console.log('res:', res);
                const item = {
                  url: res.url,
                  alt: res.name,
                  title: res.name
                };
                resolve(item);
              })
              .catch((e) => {
                reject(e);
              });
          });
        })
      );
    }
  });
</script>
