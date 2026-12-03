<template>
  <div
    style="
      height: 320px;
      width: 600px;
      resize: both;
      overflow: hidden;
      background: #e2f7df;
    "
  >
    <v-chart autoresize style="height: 100%" :option="chartOption" />
  </div>
</template>

<script setup>
  import { reactive } from 'vue';
  import VChart from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';

  use([CanvasRenderer, BarChart, GridComponent, TooltipComponent]);

  const chartOption = reactive({
    tooltip: { trigger: 'axis' },
    xAxis: [
      {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月']
      }
    ],
    yAxis: [{ type: 'value' }],
    series: [{ type: 'bar', data: [7, 5, 4, 2, 4, 7] }]
  });
</script>
