<template>
  <v-chart style="height: 320px" :option="saleChartOption" />
</template>

<script setup>
  import { ref } from 'vue';
  import VChart from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';

  // 按需加载echarts
  use([CanvasRenderer, BarChart, GridComponent, TooltipComponent]);

  // 图表配置
  const saleChartOption = ref();

  /* 获取数据 */
  const getSaleroomData = () => {
    setTimeout(() => {
      // 模拟请求接口获取数据
      const data = [
        { month: '1月', value: 816 },
        { month: '2月', value: 542 },
        { month: '3月', value: 914 },
        { month: '4月', value: 781 },
        { month: '5月', value: 355 },
        { month: '6月', value: 796 }
      ];
      saleChartOption.value = {
        tooltip: { trigger: 'axis' },
        xAxis: [{ type: 'category', data: data.map((d) => d.month) }],
        yAxis: [{ type: 'value' }],
        series: [{ type: 'bar', data: data.map((d) => d.value) }]
      };
    }, 300);
  };

  getSaleroomData();
</script>
