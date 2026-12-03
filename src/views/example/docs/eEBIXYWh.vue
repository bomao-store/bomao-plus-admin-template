<template>
  <div style="background: #000">
    <div ref="lrcRef" style="height: 325px" class="lrc-wrap"></div>
    <canvas
      ref="analyzeRef"
      style="width: 100%; height: 60px; display: block"
    ></canvas>
    <ele-xg-player
      :config="config"
      @player="onPlayer"
      style="overflow: visible"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import MusicPreset, { Analyze, Lyric } from 'xgplayer-music';

  // 播放器配置
  const config = ref({
    url: '//sf1-cdn-tos.huoshanstatic.com/obj/media-fe/xgplayer_doc_video/music/audio.mp3',
    volume: 1,
    height: 54,
    width: '100%',
    autoplay: false,
    mediaType: 'audio',
    marginControls: true,
    controls: { initShow: true, mode: 'flex' },
    ignores: [
      'mobile',
      'playbackrate',
      'musicbackward',
      'musicforward',
      'musiccover',
      'musicmeta'
    ],
    presets: ['default', MusicPreset],
    videoConfig: { crossOrigin: 'anonymous' }
  });

  // 频谱容器
  const analyzeRef = ref(null);

  // 歌词容器
  const lrcRef = ref(null);

  // 视频播放器实例
  let player = null;

  // 频谱实例
  let analyze = null;

  /* 播放器渲染完成 */
  const onPlayer = (ins) => {
    player = ins;
    player.crossOrigin = 'anonymous';
    player.on('play', () => {
      // 初始化频谱
      if (!analyze && analyzeRef.value) {
        analyze = new Analyze(player, analyzeRef.value, {
          stroke: 1,
          mode: 'vertLines',
          bgColor: 'rgba(0, 0, 0, 0)'
        });
      }
    });
    // 初始化歌词
    const lrc = `[00:00.00] 脆弱一分钟\n[00:00.00] 作曲 : 林家谦\n[00:00.00] 作词 : 徐世珍/吴辉福\n[00:00.000]编曲：林家谦\n[00:00.000]时钟不要走\n[00:04.220]让我脆弱一分钟\n[00:07.440]要多久才能习惯被放手\n[00:15.800]马克杯空了 暖暖的温热\n[00:22.660]却还在我手中停留\n[00:27.960]\n[00:29.790]勇气不要走\n[00:32.200]给我理由再冲动\n[00:35.690]去相信爱情 就算还在痛\n[00:43.960]如果我不说不会有人懂\n[00:50.720]失去你我有多寂寞\n[00:55.610]还是愿意\n[00:57.580]付出一切仅仅为了一个好梦\n[01:03.980]梦里有人真心爱我 陪我快乐也陪我沉默\n[01:11.260]没有无缘无故的痛承受越多越成熟\n[01:18.630]能让你拥抱更好的我\n[01:25.030] 谁也不要走\n[01:28.270]应该是一种奢求\n[01:31.900]可是我只想 握紧你的手\n[01:39.780]我宁愿等候 也不愿错过\n[01:46.630]你对我微笑的时候\n[01:56.780]\n[02:18.910]还是愿意\n[02:21.320]用尽全力仅仅为了一个以后\n[02:27.870]哪怕生命并不温柔哪怕被幸福一再反驳\n[02:34.870]也要相信伤痕累累 其实只是在琢磨\n[02:42.070]能让你为之一亮 的我\n[02:53.910]\n[02:56.350]制作人：林宥嘉\n[02:57.750]制作助理：张婕汝\n[02:59.010]录音师：陈文骏、叶育轩\n[03:00.410]录音室：白金录音室\n[03:01.740]混音师：SimonLi @ nOiz\n[03:03.000]OP: Terence Lam Production & Co. (Warner/Chappell Music, HK Ltd.)\n[03:04.050]SP: Warner/Chappell Music Taiwan Ltd.\n[03:04.910]OP：Universal Ms Publ Ltd Taiwan\n`;
    const lyric = new Lyric([lrc], lrcRef.value);
    lyric.bind(player);
    lyric.show();
  };
</script>

<style lang="scss" scoped>
  /* 歌词区域样式 */
  .lrc-wrap :deep(.xgplayer-lrcWrap) {
    height: 100%;
    padding: 80px 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    color: rgba(255, 255, 255, 0.8);
    font-size: 16px;
    line-height: 2;
    overflow: auto;

    /* 歌词播放状态颜色 */
    .xgplayer-lyric-item-active {
      color: #e31106;
      font-weight: bold;
    }
  }
</style>
