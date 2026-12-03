<template>
  <div style="padding: 12px">
    <ele-upload-list
      v-model="images"
      accept=""
      :before-preview="handleBeforePreview"
      @upload="onUpload"
      @remove="onRemove"
    />
    <div style="margin-top: 12px">
      <el-button @click="handleClick">回显数据</el-button>
    </div>
    <ele-modal v-model="playerVisible" destroy-on-close title="视频预览">
      <ele-xg-player :config="playerConfig" />
    </ele-modal>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const images = ref([]);

  const handleBeforePreview = (item) => {
    console.log('handleBeforePreview:', item);
    if (
      !item.url ||
      (!item.url.endsWith('.png') && !item.url.endsWith('.jpg'))
    ) {
      // 默认点击预览会打开图片预览器, 返回 false 阻止打开
      // 如果需要自定义预览操作可以在这里写自己的逻辑
      if (item.url && item.url.endsWith('.mp4')) {
        playerVisible.value = true;
        playerConfig.url = item.url;
        return false;
      }
      // 例如调用后端或者云存储的文件在线预览服务
      window.open(`https://nas.eleadmin.com/${item.fileId}`);
      return false;
    }
  };

  /* 上传事件 */
  const onUpload = (item) => {
    images.value.push({ ...item });
  };

  /* 删除事件 */
  const onRemove = (item) => {
    images.value.splice(images.value.indexOf(item), 1);
  };

  /* 回显数据 */
  const handleClick = () => {
    images.value = [
      {
        key: 1,
        name: 'c184eef391ae48dba87e3057e70238fb.jpg',
        url: 'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
        status: 'done'
      },
      {
        key: 2,
        name: 'WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
        url: 'https://cdn.eleadmin.com/20200610/WLXm7gp1EbLDtvVQgkeQeyq5OtDm00Jd.jpg',
        status: 'done'
      },
      {
        key: 3,
        name: '745cbbaa15464f6c191a10a4c7fb9a30.mp4',
        url: 'https://tianyu.v.netease.com/2024/0617/745cbbaa15464f6c191a10a4c7fb9a30.mp4',
        thumbnail: false,
        status: 'done'
      }
    ];
  };

  /* 是否打开视频预览弹窗 */
  const playerVisible = ref(false);

  /* 视频播放器配置 */
  const playerConfig = reactive({
    lang: 'zh-cn',
    fluid: true,
    url: void 0,
    volume: 0,
    autoplay: true
  });
</script>
