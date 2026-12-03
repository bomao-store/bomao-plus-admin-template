<!-- 统计卡片 -->
<template>
  <el-row :gutter="16">
    <el-col :md="6" :sm="12" :xs="24">
      <ele-card bordered class="statistics-card">
        <ele-text type="placeholder" class="statistics-header">
          <div class="statistics-header-text">总销售额</div>
          <ele-tooltip content="指标说明" placement="top" :offset="6">
            <el-icon class="statistics-header-tip">
              <QuestionCircleOutlined />
            </el-icon>
          </ele-tooltip>
        </ele-text>
        <ele-text size="xxl" class="statistics-value">
          ¥ {{ money(statistics.total_sales_amount) }}
        </ele-text>
        <div class="statistics-body">
          <div class="statistics-trend-text">
            <div>日同比{{ percentText(dayChange) }}</div>
            <ele-text
              :type="dayChange >= 0 ? 'success' : 'danger'"
              :icon="dayChange >= 0 ? CaretUpFilled : CaretDownFilled"
            />
          </div>
          <div class="statistics-trend-text">
            <div>周同比{{ percentText(weekChange) }}</div>
            <ele-text
              :type="weekChange >= 0 ? 'success' : 'danger'"
              :icon="weekChange >= 0 ? CaretUpFilled : CaretDownFilled"
            />
          </div>
        </div>
        <el-divider />
        <div>今日销售额 ¥ {{ money(statistics.today_sales_amount) }}</div>
      </ele-card>
    </el-col>
    <el-col :md="6" :sm="12" :xs="24">
      <ele-card bordered class="statistics-card">
        <ele-text type="placeholder" class="statistics-header">
          <div class="statistics-header-text">总支付笔数</div>
          <el-tag size="small" :disable-transitions="true">总</el-tag>
        </ele-text>
        <ele-text size="xxl" class="statistics-value">
          {{ count(statistics.total_payment_count) }}
        </ele-text>
        <v-chart
          ref="visitChartRef"
          :option="visitChartOption"
          style="height: 36px"
        />
        <el-divider />
        <div>今日笔数 {{ count(statistics.today_payment_count) }}</div>
      </ele-card>
    </el-col>
    <el-col :md="6" :sm="12" :xs="24">
      <ele-card bordered class="statistics-card">
        <ele-text type="placeholder" class="statistics-header">
          <div class="statistics-header-text">总充值余额</div>
          <el-tag type="danger" size="small" :disable-transitions="true">
            总
          </el-tag>
        </ele-text>
        <ele-text size="xxl" class="statistics-value">
          ¥ {{ money(statistics.total_recharge_balance) }}
        </ele-text>
        <v-chart
          ref="payNumChartRef"
          :option="payNumChartOption"
          style="height: 36px"
        />
        <el-divider />
        <div>今日充值金额 ¥ {{ money(statistics.today_recharge_amount) }}</div>
      </ele-card>
    </el-col>
    <el-col :md="6" :sm="12" :xs="24">
      <ele-card bordered class="statistics-card">
        <ele-text type="placeholder" class="statistics-header">
          <div class="statistics-header-text">总会员开通金额</div>
          <el-tag type="success" size="small" :disable-transitions="true">
            总
          </el-tag>
        </ele-text>
        <ele-text size="xxl" class="statistics-value">
          ¥ {{ money(statistics.total_open_member_amount) }}
        </ele-text>
        <div class="statistics-body">
          <el-progress
            color="linear-gradient(to right, var(--el-color-primary-light-3), var(--el-color-primary-light-5)  68%)"
            :percentage="openProgress"
            :show-text="false"
            :stroke-width="8"
            style="width: 100%"
          />
        </div>
        <el-divider />
        <div class="statistics-footer">
          <div class="statistics-trend-text">
            <div>今日开通 {{ count(statistics.today_open_member_count) }} 笔</div>
          </div>
          <div class="statistics-trend-text">
            <div>累计开通 {{ count(statistics.total_open_member_count) }} 笔</div>
          </div>
        </div>
      </ele-card>
    </el-col>
  </el-row>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { use } from 'echarts/core';
  import type { EChartsCoreOption } from 'echarts/core';
  import { CanvasRenderer } from 'echarts/renderers';
  import { LineChart, BarChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent } from 'echarts/components';
  import VChart from 'vue-echarts';
  import {
    QuestionCircleOutlined,
    CaretUpFilled,
    CaretDownFilled
  } from '@/components/icons';
  import { getAnalysisData, getSaleroomList } from '@/api/income/orders';
  import type {
    AnalysisStatistics,
    SaleroomDataItem
  } from '@/api/income/orders/model';
  import { useEcharts } from '@/utils/use-echarts';

  use([CanvasRenderer, LineChart, BarChart, GridComponent, TooltipComponent]);

  /** 访问量图表 */
  const visitChartRef = ref<InstanceType<typeof VChart> | null>(null);

  /** 支付笔数图表 */
  const payNumChartRef = ref<InstanceType<typeof VChart> | null>(null);

  useEcharts([visitChartRef, payNumChartRef], true);

  /** 统计数据 */
  const statistics = ref<AnalysisStatistics>({});

  /** 每日订单量 */
  const orderCounts = ref<SaleroomDataItem[]>([]);

  /** 每日充值金额 */
  const rechargeData = ref<SaleroomDataItem[]>([]);

  /** 每日销售额 */
  const salesData = ref<SaleroomDataItem[]>([]);

  /** 格式化为金额 */
  const money = (value?: number | string | null) => {
    const num = Number(value ?? 0);
    return Number.isFinite(num) ? num.toFixed(2) : '0.00';
  };

  /** 格式化为整数 */
  const count = (value?: number | string | null) => {
    const num = Number(value ?? 0);
    return Number.isFinite(num) ? Math.trunc(num).toString() : '0';
  };

  /** 计算环比 */
  const percentChange = (current: number, previous: number) => {
    if (previous > 0) {
      return ((current - previous) / previous) * 100;
    }
    return current > 0 ? 100 : 0;
  };

  /** 日同比 */
  const dayChange = computed(() => {
    const data = salesData.value;
    const current = Number(data[data.length - 1]?.value ?? 0);
    const previous = Number(data[data.length - 2]?.value ?? 0);
    return percentChange(current, previous);
  });

  /** 周同比 */
  const weekChange = computed(() => {
    const data = salesData.value;
    const current = Number(data[data.length - 1]?.value ?? 0);
    const previous = Number(data[data.length - 8]?.value ?? 0);
    return percentChange(current, previous);
  });

  /** 百分比文本 */
  const percentText = (value: number) => `${Math.abs(value).toFixed(1)}%`;

  /** 会员今日开通占比 */
  const openProgress = computed(() => {
    const total = Number(statistics.value.total_open_member_count ?? 0);
    const today = Number(statistics.value.today_open_member_count ?? 0);
    return total > 0 ? Math.min(100, Math.round((today / total) * 100)) : 0;
  });

  /** 访问量折线图配置 */
  const visitChartOption = computed<EChartsCoreOption>(() => ({
    tooltip: {
      trigger: 'axis',
      formatter:
        '<i style="background:var(--el-color-primary);width:10px;height:10px;margin-right:5px;border-radius:50%;display:inline-block;"></i>{b0}: {c0}'
    },
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: [
      {
        show: false,
        type: 'category',
        boundaryGap: false,
        data: orderCounts.value.map((d) => d.day)
      }
    ],
    yAxis: [
      {
        show: false,
        type: 'value',
        splitLine: { show: false }
      }
    ],
    series: [
      {
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 1.38 },
        areaStyle: {},
        data: orderCounts.value.map((d) => Number(d.value ?? 0))
      }
    ]
  }));

  /** 支付笔数柱状图配置 */
  const payNumChartOption = computed<EChartsCoreOption>(() => ({
    tooltip: {
      trigger: 'axis',
      formatter:
        '<i style="background:var(--el-color-primary-light-3);width:10px;height:10px;margin-right:5px;border-radius:50%;display:inline-block;"></i>{b0}: {c0}'
    },
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: [
      {
        show: false,
        type: 'category',
        data: rechargeData.value.map((d) => d.day)
      }
    ],
    yAxis: [
      {
        show: false,
        type: 'value',
        splitLine: { show: false }
      }
    ],
    series: [
      {
        type: 'bar',
        data: rechargeData.value.map((d) => Number(d.value ?? 0)),
        itemStyle: { borderRadius: [2, 2, 0, 0] }
      }
    ]
  }));

  /** 获取统计数据 */
  const getStatistics = () => {
    getAnalysisData()
      .then((data) => {
        statistics.value = data?.statistics ?? {};
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 获取趋势数据 */
  const getTrendData = () => {
    getSaleroomList()
      .then((data) => {
        salesData.value = data?.salesData ?? [];
        orderCounts.value = data?.orderCounts ?? [];
        rechargeData.value = data?.rechargeData ?? [];
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  onMounted(() => {
    getStatistics();
    getTrendData();
  });
</script>

<style lang="scss" scoped>
  .statistics-card {
    :deep(.ele-card-body) {
      padding: 16px 22px 12px 22px;
    }

    :deep(.el-divider) {
      margin: 12px 0;
      opacity: 0.6;
    }

    .statistics-header {
      display: flex;
      align-items: center;

      .statistics-header-text {
        flex: 1;
      }

      .statistics-header-tip {
        font-size: 15px;
        cursor: help;
      }
    }

    .statistics-value {
      margin-top: 4px;
    }

    .statistics-body {
      height: 36px;
      display: flex;
      padding-top: 18px;
      box-sizing: border-box;
    }

    .statistics-trend-text {
      display: flex;
      align-items: center;
      white-space: nowrap;
      word-break: break-all;
      overflow: hidden;

      .el-icon {
        font-size: 16px;
        margin-left: 4px;
      }

      & + .statistics-trend-text {
        margin-left: 14px;
      }
    }

    .statistics-footer {
      display: flex;
      align-items: center;
    }
  }
</style>
