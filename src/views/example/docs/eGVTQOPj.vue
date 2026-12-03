<template>
  <v-chart style="height: 320px" :option="saleChartOption" />
</template>

<script setup>
  import { reactive, provide } from 'vue';
  import VChart, { THEME_KEY } from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import { ChartTheme /* ChartThemeDark */ } from 'ele-admin-plus';

  // 按需加载echarts
  use([CanvasRenderer, BarChart, GridComponent, TooltipComponent]);

  // EleAdminPlus提供的主题, 对颜色间距等都做了默认设置
  provide(THEME_KEY, ChartTheme);
  //provide(THEME_KEY, ChartThemeDark);  // 这个是暗黑模式的主题

  // 图表配置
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
</script>
