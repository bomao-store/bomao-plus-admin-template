<template>
  <v-chart style="height: 485px" :option="userCountMapOption" />
</template>

<script setup>
  import { ref } from 'vue';
  import VChart from 'vue-echarts';
  import { use, registerMap } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { MapChart } from 'echarts/charts';
  import {
    VisualMapComponent,
    GeoComponent,
    TooltipComponent
  } from 'echarts/components';
  import { getChinaMapData } from '@/api/dashboard/monitor';

  use([
    CanvasRenderer,
    MapChart,
    VisualMapComponent,
    GeoComponent,
    TooltipComponent
  ]);

  // 地图图表配置
  const userCountMapOption = ref();

  /* 获取中国地图数据并注册地图 */
  const registerChinaMap = () => {
    getChinaMapData()
      .then((data) => {
        registerMap('china', data);
        getUserCountData();
      })
      .catch((e) => {
        console.error(e);
      });
  };

  /* 获取数据 */
  const getUserCountData = () => {
    setTimeout(() => {
      // 模拟请求接口获取数据
      const data = [
        { name: '贵州', value: 570 },
        { name: '云南', value: 8890 },
        { name: '重庆', value: 10010 },
        { name: '吉林', value: 5056 },
        { name: '山西', value: 2123 },
        { name: '天津', value: 9130 },
        { name: '江西', value: 10170 },
        { name: '广西', value: 6172 },
        { name: '陕西', value: 9251 },
        { name: '黑龙江', value: 5125 },
        { name: '安徽', value: 9530 },
        { name: '北京', value: 51919 },
        { name: '福建', value: 3756 },
        { name: '上海', value: 59190 },
        { name: '湖北', value: 37109 },
        { name: '湖南', value: 8966 },
        { name: '四川', value: 31020 }
      ];
      const temp = data.sort((a, b) => b.value - a.value);
      const min = temp[temp.length - 1].value || 0;
      const max = temp[0].value || 1;
      //
      userCountMapOption.value = {
        tooltip: { trigger: 'item' },
        visualMap: {
          min: min,
          max: max,
          text: ['高', '低'],
          calculable: true,
          color: ['#1890FF', '#EBF3FF']
        },
        series: [
          {
            name: '用户数',
            label: { show: true },
            type: 'map',
            map: 'china',
            data: temp
          }
        ]
      };
    }, 300);
  };

  registerChinaMap();
</script>
