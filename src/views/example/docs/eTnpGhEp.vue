<template>
  <div style="padding: 16px">
    <ele-xg-player :config="config" @player="onPlayer" />
    <div style="margin-top: 16px">
      <el-input
        v-model="text"
        placeholder="请输入弹幕内容"
        :disabled="!ready"
      />
    </div>
    <div style="margin-top: 16px">
      <el-button @click="shoot" :disabled="!ready">发射</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import Danmu from 'xgplayer/es/plugins/danmu';
  import 'xgplayer/es/plugins/danmu/index.css';

  // 视频播放器配置
  const config = ref({
    lang: 'zh-cn',
    fluid: true,
    url: 'https://tianyu.v.netease.com/2024/0617/745cbbaa15464f6c191a10a4c7fb9a30.mp4',
    poster:
      'https://imgcache.qq.com/open_proj/proj_qcloud_v2/gateway/solution/general-video/css/img/scene/6.png',
    // 这里配置插件
    plugins: [Danmu],
    danmu: {
      comments: [
        {
          id: '1',
          start: 2500,
          txt: '空降',
          duration: 15000,
          color: true,
          style: {
            color: '#ffcd08',
            fontSize: '20px'
          }
        },
        {
          id: '2',
          start: 3500,
          txt: '空降',
          duration: 15000,
          color: true,
          style: {
            color: '#ffcd08',
            fontSize: '20px'
          }
        },
        {
          id: '3',
          start: 4500,
          txt: '简直碉堡了',
          duration: 15000,
          color: true,
          style: {
            color: '#ffcd08',
            fontSize: '20px'
          }
        },
        {
          id: '4',
          start: 5000,
          txt: '弹幕护体',
          duration: 15000,
          color: true,
          style: {
            color: '#ffcd08',
            fontSize: '20px'
          }
        },
        {
          id: '5',
          start: 6500,
          txt: '前方高能',
          duration: 15000,
          color: true,
          style: {
            color: '#ffcd08',
            fontSize: '20px'
          }
        }
      ]
    }
  });

  // 弹幕内容
  const text = ref('');

  // 视频播放器是否实例化完成
  const ready = ref(false);

  // 视频播放器实例
  let playerIns;

  /* 播放器渲染完成 */
  const onPlayer = (player) => {
    playerIns = player;
    playerIns.on('play', () => {
      ready.value = true;
    });
  };

  /* 发射弹幕 */
  const shoot = () => {
    if (!playerIns) {
      return;
    }
    if (!text.value) {
      return;
    }
    const danmuIns = playerIns.getPlugin('danmu');
    danmuIns.sendComment({
      id: new Date().getTime(),
      duration: 15000,
      color: true,
      start: playerIns.currentTime * 1000,
      txt: text.value,
      style: {
        color: '#fa1f41',
        fontSize: '20px',
        border: 'solid 1px #fa1f41'
      }
    });
    text.value = '';
  };
</script>
