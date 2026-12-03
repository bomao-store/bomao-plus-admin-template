<template>
  <v-chart style="height: 320px" :option="saleChartOption" @click="onClick" />
</template>

<script setup>
  import { reactive } from 'vue';
  import VChart from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';

  use([CanvasRenderer, BarChart, GridComponent, TooltipComponent]);

  const saleChartOption = reactive({
    tooltip: { trigger: 'axis' },
    xAxis: [
      {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月']
      }
    ],
    yAxis: [{ type: 'value' }],
    series: [
      {
        type: 'bar',
        data: [816, 542, 914, 781, 355, 796]
      }
    ]
  });

  // 其它事件也与 click 事件一样, 具体可查看 vue-echarts 的 github 上说明
  const onClick = (params) => {
    console.log(params);
    // 基本所有图表都会有 name 和 value 属性
    console.log(`点击了月份: ${params.name}, 销售额: ${params.value}`);
  };
</script>
