<template>
  <v-chart style="height: 330px" :option="hotSearchChartOption" />
</template>

<script setup>
  import { ref } from 'vue';
  import VChart from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { TooltipComponent } from 'echarts/components';
  import 'echarts-wordcloud';

  use([CanvasRenderer, TooltipComponent]);

  // 词云图表配置
  const hotSearchChartOption = ref();

  /* 获取词云数据 */
  const getWordCloudData = () => {
    setTimeout(() => {
      // 模拟请求接口获取数据
      const data = [
        { name: '软妹子', value: 23 },
        { name: '汪星人', value: 23 },
        { name: '长腿欧巴', value: 23 },
        { name: '萝莉', value: 22 },
        { name: '辣~', value: 22 },
        { name: 'K歌', value: 22 },
        { name: '大长腿', value: 21 },
        { name: '川妹子', value: 21 },
        { name: '女神', value: 21 },
        { name: '米粉', value: 20 },
        { name: '专注设计', value: 20 },
        { name: '逛街', value: 20 },
        { name: '黑长直', value: 20 },
        { name: '海纳百川', value: 19 },
        { name: '萌萌哒', value: 19 },
        { name: '坚持', value: 19 },
        { name: '话唠', value: 19 },
        { name: '果粉', value: 18 },
        { name: '喵星人', value: 18 },
        { name: '花粉', value: 18 },
        { name: '衬衫控', value: 18 }
      ];
      hotSearchChartOption.value = {
        tooltip: {
          show: true,
          confine: true,
          borderWidth: 1
        },
        series: [
          {
            type: 'wordCloud',
            width: '100%',
            height: '100%',
            sizeRange: [12, 24],
            gridSize: 6,
            textStyle: {
              color: () => {
                const colors = [
                  '#025DF4',
                  '#DB6BCF',
                  '#2498D1',
                  '#BBBDE6',
                  '#4045B2',
                  '#21A97A',
                  '#FF745A',
                  '#007E99',
                  '#FFA8A8',
                  '#2391FF',
                  '#FFC328',
                  '#A0DC2C',
                  '#946DFF',
                  '#626681',
                  '#EB4185',
                  '#CD8150',
                  '#36BCCB',
                  '#327039',
                  '#803488',
                  '#83BC99'
                ];
                return colors[
                  Math.floor(
                    Math.random() * (0 - colors.length) + colors.length
                  )
                ];
              }
            },
            emphasis: {
              textStyle: {
                shadowBlur: 8,
                shadowColor: 'rgba(0, 0, 0, .15)'
              }
            },
            data: data
          }
        ]
      };
    }, 300);
  };

  getWordCloudData();
</script>
