<template>
  <div style="padding: 16px 16px 0 16px">
    <byte-md-editor v-model="content" :config="config" height="600px" />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';

  // 编辑器内容, 双向绑定
  const content = ref('');

  // 配置
  const config = reactive({
    // uploadImages 方法需要返回一个 Promise
    uploadImages: async (files) => {
      // files 是选择的文件, 数组类型(因为可以多选)
      console.log('files:', files);
      // 也需要返回一个数组, 数据格式为
      return [
        {
          url: 'https://cdn.eleadmin.com/20200610/avatar.jpg',
          alt: 'avatar.jpg',
          title: 'avatar.jpg'
        }
      ];
    }
  });
</script>
