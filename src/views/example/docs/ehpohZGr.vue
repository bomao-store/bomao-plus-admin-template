<template>
  <div style="padding: 16px 16px 0 16px">
    <tinymce-editor ref="editorRef" v-model="content" :init="config" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import TinymceEditor from '@/components/TinymceEditor/index.vue';
  import request from '@/utils/request';

  const editorRef = ref(null);

  const content = ref('');

  const config = ref({
    height: 520,
    file_picker_callback: (callback, value, meta) => {
      const input = document.createElement('input');
      input.setAttribute('type', 'file');
      // 设定文件可选类型
      if (meta.filetype === 'image') {
        input.setAttribute('accept', 'image/*');
      } else if (meta.filetype === 'media') {
        input.setAttribute('accept', 'video/*');
        //input.setAttribute('accept', 'audio/*');
      }
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) {
          return;
        }
        if (meta.filetype === 'media') {
          if (!file.type.startsWith('video/')) {
            editorRef.value?.alert?.({ content: '只能选择视频文件' });
            return;
          }
        }
        if (file.size / 1024 / 1024 > 20) {
          editorRef.value?.alert?.({ content: '大小不能超过 20MB' });
          return;
        }
        // 使用 axios 上传，实际开发这段建议写在 api 中再调用 api
        const formData = new FormData();
        formData.append('file', file, file.name);
        request
          .post('/file/upload', formData)
          .then((res) => {
            if (res.data.data && res.data.data.url) {
              // 上传成功后需要调用 callback 方法回调文件地址以及文件名 text 和 alt
              callback(res.data.data.url, {
                text: file.name,
                alt: file.name
              });
            } else {
              editorRef.value?.alert?.({ content: res.data.message });
            }
          })
          .catch((e) => {
            console.error(e);
            editorRef.value?.alert?.({ content: e.message });
          });
      };
      input.click();
    }
  });
</script>
