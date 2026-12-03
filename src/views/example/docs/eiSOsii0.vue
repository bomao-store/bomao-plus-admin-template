<template>
  <div style="padding: 16px">
    <el-button @click="openImageViewer">打开图片预览</el-button>
    <ele-image-viewer
      v-model="showImageViewer"
      :url-list="urlList"
      :initial-index="0"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  /** 是否打开图片预览组件 */
  const showImageViewer = ref(false);

  /** 图片列表 */
  const urlList = ref([
    'https://cdn.eleadmin.com/20200610/RZ8FQmZfHkcffMlTBCJllBFjEhEsObVo.jpg',
    'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
    'https://cdn.eleadmin.com/20200610/4Z0QR2L0J1XStxBh99jVJ8qLfsGsOgjU.jpg',
    'https://cdn.eleadmin.com/20200610/ttkIjNPlVDuv4lUTvRX8GIlM2QqSe0jg.jpg',
    'https://cdn.eleadmin.com/20200610/fAenQ8nvRjL7x0i0jEfuDBZHvJfHf3v6.jpg',
    'https://cdn.eleadmin.com/20200610/LrCTN2j94lo9N7wEql7cBr1Ux4rHMvmZ.jpg',
    'https://cdn.eleadmin.com/20200610/yeKvhT20lMU0f1T3Y743UlGEOLLnZSnp.jpg',
    'https://cdn.eleadmin.com/20200610/CyrCNmTJfv7D6GFAg39bjT3eRkkRm5dI.jpg'
  ]);

  /** 打开图片预览组件 */
  const openImageViewer = () => {
    showImageViewer.value = true;
  };
</script>
