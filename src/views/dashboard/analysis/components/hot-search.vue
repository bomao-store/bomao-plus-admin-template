<template>
  <ele-card bordered header="会员消费排行">
    <v-chart
      ref="hotSearchChartRef"
      :option="hotSearchChartOption"
      style="height: 338px"
      @click="handleHotSearchChartClick"
    />
  </ele-card>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { use } from 'echarts/core';
  import type { EChartsCoreOption } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { LineChart, BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import VChart from 'vue-echarts';
  import 'echarts-wordcloud';
  import { EleMessage } from 'ele-admin-plus';
  import { pageRankingMembers } from '@/api/member/member';
  import type { MemberRankingParam } from '@/api/member/member/model';
  import { useEcharts } from '@/utils/use-echarts';

  use([CanvasRenderer, LineChart, BarChart, GridComponent, TooltipComponent]);

  const hotSearchChartRef = ref<InstanceType<typeof VChart> | null>(null);

  useEcharts([hotSearchChartRef]);

  /** 会员消费排行数据 */
  const rankingData = ref<
    { name: string; value: number; amount: number; email: string }[]
  >([]);

  /** 词云图表配置 */
  const hotSearchChartOption = computed<EChartsCoreOption>(() => ({
    tooltip: {
      show: true,
      confine: true,
      borderWidth: 1,
      formatter: (params: any) =>
        `${params.data?.email ?? params.name}<br/>消费金额: ${Number(params.data?.amount ?? 0).toFixed(2)}`
    },
    series: [
      {
        type: 'wordCloud',
        width: '100%',
        height: '100%',
        sizeRange: [8, 16],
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
              Math.floor(Math.random() * (0 - colors.length) + colors.length)
            ];
          }
        },
        emphasis: {
          textStyle: {
            textShadowBlur: 2,
            textShadowColor: 'hsla(0, 0%, 68%, 0.6)'
          }
        },
        data: rankingData.value
      }
    ]
  }));

  /** 获取会员消费排行数据 */
  const getWordCloudData = () => {
    pageRankingMembers({
      page: 1,
      limit: 30,
      sort: 'total_spent',
      order: 'desc'
    } as MemberRankingParam)
      .then((data) => {
        rankingData.value = (data?.list ?? []).map((item) => {
          const amount = Number(item.totalSpent ?? 0);
          const email = item.email ?? '-';
          return {
            name: email.split('@')[0] || email,
            value: Math.max(1, amount),
            amount,
            email
          };
        });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 图表点击事件 */
  const handleHotSearchChartClick = (params: any) => {
    EleMessage.info({
      message: `点击了: ${params.name} , 消费金额: ${Number(params.data?.amount ?? 0).toFixed(2)}`,
      plain: true
    });
  };

  onMounted(() => {
    getWordCloudData();
  });
</script>
