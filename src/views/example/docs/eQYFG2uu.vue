<template>
  <div style="padding: 16px">
    <ele-xg-player :config="config" @player="onPlayer" />
    <div style="margin-top: 16px">
      <el-button @click="play">播放</el-button>
      <el-button @click="pause">暂停</el-button>
      <el-button @click="replay">重新播放</el-button>
      <el-button @click="changeSrc">切换视频源</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 视频播放器配置
  const config = ref({
    lang: 'zh-cn',
    fluid: true,
    // 视频地址
    url: 'https://s1.pstatp.com/cdn/expire-1-M/byted-player-videos/1.0.0/xgplayer-demo.mp4',
    // 封面
    poster:
      'https://imgcache.qq.com/open_proj/proj_qcloud_v2/gateway/solution/general-video/css/img/scene/1.png',
    // 开启倍速播放
    playbackRate: [0.5, 1, 1.5, 2],
    // 开启画中画
    pip: true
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

  /* 重新播放 */
  const replay = () => {
    if (playerIns) {
      playerIns.replay();
    }
  };

  /* 切换视频源 */
  const changeSrc = () => {
    config.value = {
      ...config.value,
      url: 'https://tianyu.v.netease.com/2024/0617/745cbbaa15464f6c191a10a4c7fb9a30.mp4',
      poster:
        'https://imgcache.qq.com/open_proj/proj_qcloud_v2/gateway/solution/general-video/css/img/scene/6.png'
    };
  };
</script>
