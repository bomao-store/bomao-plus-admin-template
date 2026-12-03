<template>
  <ele-card
    bordered
    header="近12天销售与充值情况"
    :body-style="{ padding: '16px 6px 0 0' }"
  >
    <v-chart
      ref="visitHourChartRef"
      :option="visitHourChartOption"
      style="height: 362px"
    />
  </ele-card>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { use } from 'echarts/core';
  import type { EChartsCoreOption } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { LineChart } from 'echarts/charts';
  import {
    GridComponent,
    TooltipComponent,
    LegendComponent
  } from 'echarts/components';
  import VChart from 'vue-echarts';
  import { getSaleroomList } from '@/api/income/orders';
  import type { SaleroomDataItem } from '@/api/income/orders/model';
  import { useEcharts } from '@/utils/use-echarts';

  use([
    CanvasRenderer,
    LineChart,
    GridComponent,
    TooltipComponent,
    LegendComponent
  ]);

  const visitHourChartRef = ref<InstanceType<typeof VChart> | null>(null);

  useEcharts([visitHourChartRef], true);

  /** 每日销售额 */
  const salesData = ref<SaleroomDataItem[]>([]);

  /** 每日充值金额 */
  const rechargeData = ref<SaleroomDataItem[]>([]);

  /** 近 12 天销售与充值折线图配置 */
  const visitHourChartOption = computed<EChartsCoreOption>(() => ({
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['销售额', '充值金额'],
      top: 0,
      right: 20
    },
    xAxis: [
      {
        type: 'category',
        boundaryGap: false,
        data: salesData.value.map((d) => d.day)
      }
    ],
    yAxis: [{ type: 'value' }],
    series: [
      {
        name: '销售额',
        type: 'line',
        smooth: true,
        symbol: 'none',
        areaStyle: {},
        data: salesData.value.map((d) => Number(d.value ?? 0))
      },
      {
        name: '充值金额',
        type: 'line',
        smooth: true,
        symbol: 'none',
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(97, 221, 170, 0.6)' },
              { offset: 1, color: 'rgba(97, 221, 170, 0.2)' }
            ]
          }
        },
        data: rechargeData.value.map((d) => Number(d.value ?? 0))
      }
    ]
  }));

  /** 获取近 12 天数据 */
  const getVisitHourData = () => {
    getSaleroomList()
      .then((data) => {
        salesData.value = data?.salesData ?? [];
        rechargeData.value = data?.rechargeData ?? [];
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  onMounted(() => {
    getVisitHourData();
  });
</script>
