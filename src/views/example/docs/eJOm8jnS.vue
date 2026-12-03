<template>
  <div style="padding: 16px">
    <ele-xg-player :config="config" @player="onPlayer" />
    <div style="margin-top: 16px">
      <el-button @click="play">播放</el-button>
      <el-button @click="pause">暂停</el-button>
      <el-button @click="changeSrc">切换视频源</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import HlsPlugin from 'xgplayer-hls';

  // 视频播放器配置
  const config = ref({
    lang: 'zh-cn',
    fluid: true,
    // 视频地址
    url: 'https://ali-m-l.cztv.com/channels/lantian/channel001/1080p.m3u8',
    // 封面
    poster:
      'https://imgcache.qq.com/open_proj/proj_qcloud_v2/gateway/solution/general-video/css/img/scene/1.png',
    // 开启画中画
    pip: true,
    // 移除进度条/时间/倍数播放插件
    ignores: ['progress', 'time', 'playbackrate'],
    // 插件
    plugins: [HlsPlugin],
    // 插件配置
    hls: {
      retryCount: 3, // 重试 3 次, 默认值
      retryDelay: 1000, // 每次重试间隔 1 秒, 默认值
      loadTimeout: 10000 // 请求超时时间为 10 秒, 默认值
    }
  });

  // 视频播放器实例
  let playerIns;

  /* 播放器渲染完成 */
  const onPlayer = (player) => {
    playerIns = player;
  };

  /* 播放 */
  const play = () => {
    if (playerIns && playerIns.paused) {
      playerIns.play();
    }
  };

  /* 暂停 */
  const pause = () => {
    if (playerIns) {
      playerIns.pause();
    }
  };

  /* 切换视频源 */
  const changeSrc = () => {
    config.value = {
      ...config.value,
      url: 'https://ali-m-l.cztv.com/channels/lantian/channel008/1080p.m3u8',
      poster:
        'https://imgcache.qq.com/open_proj/proj_qcloud_v2/gateway/solution/general-video/css/img/scene/6.png'
    };
  };
</script>
