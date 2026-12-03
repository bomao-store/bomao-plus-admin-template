<template>
  <DocLayout hash="e7Jepn4q">
    <ele-page>
      <ele-card>
        <v-chart
          ref="saleChartRef"
          style="height: 320px"
          :option="saleChartOption"
        />
        <v-chart
          ref="visitChartRef"
          style="height: 360px"
          :option="visitChartOption"
        />
      </ele-card>
    </ele-page>
  </DocLayout>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import VChart from 'vue-echarts';
  import { use } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { BarChart, LineChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import { useBodyResize } from '@/utils/use-body-resize';
  import DocLayout from './common/doc-layout.vue';

  use([CanvasRenderer, BarChart, LineChart, GridComponent, TooltipComponent]);

  // 图表ref
  const saleChartRef = ref(null);
  const visitChartRef = ref(null);

  // 在侧栏折叠展开以及浏览器窗口大小改变后重置尺寸
  useBodyResize(() => {
    saleChartRef.value?.resize?.();
    visitChartRef.value?.resize?.();
  });

  // 柱状图配置
  const saleChartOption = reactive({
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

  // 折线图配置
  const visitChartOption = reactive({
    tooltip: { trigger: 'axis' },
    xAxis: [
      {
        type: 'category',
        boundaryGap: false,
        data: ['1月', '2月', '3月', '4月', '5月', '6月']
      }
    ],
    yAxis: [{ type: 'value' }],
    series: [
      {
        type: 'line',
        smooth: true,
        symbol: 'none',
        areaStyle: { opacity: 0.5 },
        data: [7, 5, 4, 2, 4, 7]
      }
    ]
  });
</script>
