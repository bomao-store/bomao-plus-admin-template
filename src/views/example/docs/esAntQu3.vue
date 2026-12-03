<template>
  <div style="padding: 16px">
    <div ref="mapRef" style="height: 300px; max-width: 800px"></div>
    <div style="padding-top: 12px">
      <el-button @click="startTrackAnim">开始动画</el-button>
      <el-button @click="pauseTrackAnim">暂停动画</el-button>
      <el-button @click="resumeTrackAnim">继续动画</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue';
  import AMapLoader from '@amap/amap-jsapi-loader';

  //
  const mapRef = ref(null);

  // 地图实例
  let mapIns;

  // 小车 marker
  let carMarker;

  // 轨迹路线
  const lineData = [
    [116.478935, 39.997761],
    [116.478939, 39.997825],
    [116.478912, 39.998549],
    [116.478912, 39.998549],
    [116.478998, 39.998555],
    [116.478998, 39.998555],
    [116.479282, 39.99856],
    [116.479658, 39.998528],
    [116.480151, 39.998453],
    [116.480784, 39.998302],
    [116.480784, 39.998302],
    [116.481149, 39.998184],
    [116.481573, 39.997997],
    [116.481863, 39.997846],
    [116.482072, 39.997718],
    [116.482362, 39.997718],
    [116.483633, 39.998935],
    [116.48367, 39.998968],
    [116.484648, 39.999861]
  ];

  /* 渲染地图 */
  const renderMap = () => {
    AMapLoader.load({
      key: import.meta.env.VITE_MAP_KEY,
      version: '2.0',
      plugins: ['AMap.MoveAnimation', 'AMap.Marker', 'AMap.Polyline']
    })
      .then((AMap) => {
        // 渲染地图
        mapIns = new AMap.Map(mapRef.value, {
          zoom: 17,
          center: [116.478935, 39.997761]
        });
        // 创建小车 marker
        carMarker = new AMap.Marker({
          map: mapIns,
          position: [116.478935, 39.997761],
          icon: 'https://a.amap.com/jsapi_demos/static/demo-center-v2/car.png',
          offset: new AMap.Pixel(-13, -26)
        });
        // 绘制轨迹
        new AMap.Polyline({
          map: mapIns,
          path: lineData,
          showDir: true,
          strokeColor: '#2288FF', // 线颜色
          strokeOpacity: 1, // 线透明度
          strokeWeight: 6 // 线宽
          //strokeStyle: 'solid'  // 线样式
        });
        // 通过的轨迹
        const passedPolyline = new AMap.Polyline({
          map: mapIns,
          showDir: true,
          strokeColor: '#44BB55', // 线颜色
          strokeOpacity: 1, // 线透明度
          strokeWeight: 6 // 线宽
        });
        // 小车移动回调
        carMarker.on('moving', (e) => {
          passedPolyline.setPath(e.passedPath);
        });
        // 地图自适应
        mapIns.setFitView();
      })
      .catch((e) => {
        console.error(e);
      });
  };

  /* 开始轨迹回放动画 */
  const startTrackAnim = () => {
    if (carMarker) {
      carMarker.stopMove();
      carMarker.moveAlong(lineData, {
        duration: 200,
        autoRotation: true
      });
    }
  };

  /* 暂停轨迹回放动画 */
  const pauseTrackAnim = () => {
    if (carMarker) {
      carMarker.pauseMove();
    }
  };

  /* 继续开始轨迹回放动画 */
  const resumeTrackAnim = () => {
    if (carMarker) {
      carMarker.resumeMove();
    }
  };

  /* 渲染地图 */
  onMounted(() => {
    renderMap();
  });

  /* 销毁地图 */
  onBeforeUnmount(() => {
    if (mapIns) {
      mapIns.destroy();
    }
  });
</script>
