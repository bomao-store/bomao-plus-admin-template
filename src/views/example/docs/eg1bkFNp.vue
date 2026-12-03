<template>
  <div ref="mapRef" style="height: 300px; max-width: 800px"></div>
</template>

<script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue';
  import AMapLoader from '@amap/amap-jsapi-loader';

  //
  const mapRef = ref(null);

  // 地图实例
  let mapIns;

  /* 渲染地图 */
  const renderMap = () => {
    AMapLoader.load({
      key: import.meta.env.VITE_MAP_KEY,
      version: '2.0',
      plugins: ['AMap.InfoWindow', 'AMap.Marker']
    })
      .then((AMap) => {
        // 渲染地图
        mapIns = new AMap.Map(mapRef.value, {
          zoom: 13, // 初缩放级别
          center: [114.346084, 30.511215] // 初始中心点
        });
        // 创建信息窗体
        const infoWindow = new AMap.InfoWindow({
          content: `
                    <div style="color: #333;">
                        <div style="padding: 5px;font-size: 16px;">武汉易云智科技有限公司</div>
                        <div style="padding: 0 5px;">地址：湖北省武汉市洪山区雄楚大道222号</div>
                        <div style="padding: 0 5px;">电话：020-123456789</div>
                    </div>
                    <a style="padding: 8px 5px 0;text-decoration: none;display: inline-block;color: #1677ff;"
                       href="//uri.amap.com/marker?position=114.346084,30.511215&name=武汉易云智科技有限公司"
                       target="_blank">到这里去→
                    </a>
                    `
        });
        infoWindow.open(mapIns, [114.346084, 30.511215]);
        // 添加标记点
        const icon = new AMap.Icon({
          size: new AMap.Size(25, 34),
          image:
            '//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png',
          imageSize: new AMap.Size(25, 34)
        });
        const marker = new AMap.Marker({
          icon: icon,
          position: [114.346084, 30.511215],
          offset: new AMap.Pixel(-12, -28)
        });
        marker.setMap(mapIns);
        marker.on('click', () => {
          infoWindow.open(mapIns);
        });
      })
      .catch((e) => {
        console.error(e);
      });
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
