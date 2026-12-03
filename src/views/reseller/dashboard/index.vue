<template>
  <ele-page hide-footer>
    <el-row :gutter="16">
      <el-col
        v-for="card in statCards"
        :key="card.label"
        :lg="6"
        :md="8"
        :sm="12"
        :xs="24"
        style="margin-bottom: 16px"
      >
        <ele-card :body-style="{ padding: '18px 20px' }">
          <div class="stat-card">
            <div class="stat-icon" :style="{ background: card.bg, color: card.color }">
              <el-icon :size="22"><component :is="card.icon" /></el-icon>
            </div>
            <div class="stat-content">
              <div class="stat-label">{{ card.label }}</div>
              <div class="stat-value">{{ card.value }}</div>
              <div v-if="card.hint" class="stat-hint">{{ card.hint }}</div>
            </div>
          </div>
        </ele-card>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <el-col :lg="14" :md="24" style="margin-bottom: 16px">
        <ele-card header="最近分销订单">
          <el-table :data="overview?.recentOrders ?? []" size="small" stripe>
            <el-table-column prop="orderId" label="订单号" min-width="170" />
            <el-table-column prop="productName" label="商品" min-width="150" show-overflow-tooltip />
            <el-table-column prop="domain" label="分销域名" min-width="140" show-overflow-tooltip />
            <el-table-column label="售价" width="100" align="right">
              <template #default="{ row }">
                {{ formatMoney(row.resellerAmount) }}
              </template>
            </el-table-column>
            <el-table-column label="利润" width="100" align="right">
              <template #default="{ row }">
                <span :class="{ 'profit-blocked': row.profitEligible === 0 }">
                  {{ formatMoney(row.profitAmount) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="90" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="orderStatusType(row.orderStatus)">
                  {{ orderStatusText(row.orderStatus) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="下单时间" width="160">
              <template #default="{ row }">
                {{ formatDateTime(row.orderCreateTime || row.createTime) }}
              </template>
            </el-table-column>
            <template #empty>
              <span style="color: #999">暂无分销订单</span>
            </template>
          </el-table>
        </ele-card>
      </el-col>
      <el-col :lg="10" :md="24" style="margin-bottom: 16px">
        <ele-card header="分销商排行">
          <div
            v-for="(item, index) in overview?.topResellers ?? []"
            :key="item.resellerId"
            class="rank-item"
          >
            <div class="rank-index" :class="{ top: index < 3 }">{{ index + 1 }}</div>
            <div class="rank-main">
              <div class="rank-name">
                {{ item.nickName || item.email || '分销商 #' + item.resellerId }}
              </div>
              <div class="rank-sub">
                订单 {{ item.orders }} · 已支付 {{ item.paid }}
              </div>
            </div>
            <div class="rank-profit">
              <div>{{ formatMoney(item.profit) }}</div>
              <div class="rank-profit-label">利润</div>
            </div>
          </div>
          <el-empty
            v-if="!(overview?.topResellers ?? []).length"
            description="暂无分销商数据"
            :image-size="70"
          />
        </ele-card>
      </el-col>
    </el-row>

    <ele-card header="运营概况">
      <el-row :gutter="16">
        <el-col :lg="12" :md="24">
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="待审核分销商">
              <el-tag type="warning" size="small">
                {{ overview?.profiles?.pending_review ?? 0 }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="已启用分销商">
              <el-tag type="success" size="small">
                {{ overview?.profiles?.active ?? 0 }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="待审核域名">
              {{ overview?.domains?.pending_review ?? 0 }}
            </el-descriptions-item>
            <el-descriptions-item label="已生效域名">
              {{ overview?.domains?.active ?? 0 }}
            </el-descriptions-item>
            <el-descriptions-item label="分销站点配置">
              {{ overview?.siteConfigs ?? 0 }}
            </el-descriptions-item>
            <el-descriptions-item label="自买拦截订单">
              {{ overview?.orders?.selfDealingBlocked ?? 0 }}
            </el-descriptions-item>
          </el-descriptions>
        </el-col>
        <el-col :lg="12" :md="24">
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="可用余额">
              {{ formatMoney(overview?.finance?.available) }}
            </el-descriptions-item>
            <el-descriptions-item label="锁定余额">
              {{ formatMoney(overview?.finance?.locked) }}
            </el-descriptions-item>
            <el-descriptions-item label="负余额">
              <span style="color: #f56c6c">
                {{ formatMoney(overview?.finance?.negative) }}
              </span>
            </el-descriptions-item>
            <el-descriptions-item label="待处理提现">
              <el-tag v-if="overview?.pendingWithdraws" type="warning" size="small">
                {{ overview?.pendingWithdraws }} 笔
              </el-tag>
              <span v-else>0 笔</span>
            </el-descriptions-item>
            <el-descriptions-item label="累计退款扣减">
              {{ formatMoney(overview?.orders?.refundDeducted) }}
            </el-descriptions-item>
            <el-descriptions-item label="分销活跃数">
              {{ overview?.orders?.activeResellers ?? 0 }}
            </el-descriptions-item>
          </el-descriptions>
        </el-col>
      </el-row>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import {
    ClusterOutlined,
    FundOutlined,
    IdcardOutlined,
    ShoppingOutlined
  } from '@/components/icons';
  import { EleMessage } from 'ele-admin-plus';
  import { getResellerOverview } from '@/api/reseller';
  import type { ResellerOverview } from '@/api/reseller/model';
  import { formatDateTime, formatMoney } from '../utils';

  defineOptions({ name: 'ResellerDashboard' });

  const overview = ref<ResellerOverview | null>(null);

  const statCards = computed(() => [
    {
      label: '分销商总数',
      value: overview.value?.profiles?.total ?? 0,
      hint: `待审核 ${overview.value?.profiles?.pending_review ?? 0}`,
      icon: IdcardOutlined,
      bg: '#eef2ff',
      color: '#4f46e5'
    },
    {
      label: '已启用分销商',
      value: overview.value?.profiles?.active ?? 0,
      hint: `结算冻结 ${overview.value?.profiles?.settlementFrozen ?? 0}`,
      icon: ClusterOutlined,
      bg: '#ecfdf5',
      color: '#059669'
    },
    {
      label: '分销订单',
      value: overview.value?.orders?.total ?? 0,
      hint: `已支付 ${overview.value?.orders?.paid ?? 0}`,
      icon: ShoppingOutlined,
      bg: '#fff7ed',
      color: '#ea580c'
    },
    {
      label: '分销利润',
      value: formatMoney(overview.value?.orders?.profit),
      hint: `可用余额 ${formatMoney(overview.value?.finance?.available)}`,
      icon: FundOutlined,
      bg: '#fef2f2',
      color: '#dc2626'
    }
  ]);

  const orderStatusText = (status?: number) => {
    switch (status) {
      case 0:
        return '未支付';
      case 1:
        return '已支付';
      case 2:
        return '等待发货';
      case 3:
        return '已发货';
      case 1000:
        return '已退款';
      case 1001:
        return '部分退款';
      default:
        return '未知';
    }
  };

  const orderStatusType = (status?: number) => {
    switch (status) {
      case 0:
        return 'warning';
      case 1:
        return 'success';
      case 2:
        return 'warning';
      case 3:
        return 'primary';
      case 1000:
      case 1001:
        return 'danger';
      default:
        return 'info';
    }
  };

  const load = () => {
    getResellerOverview()
      .then((data) => {
        overview.value = data;
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  onMounted(load);
</script>

<style scoped>
  .stat-card {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .stat-label {
    color: #8c8c8c;
    font-size: 13px;
  }

  .stat-value {
    font-size: 24px;
    font-weight: 600;
    color: #1f1f1f;
    line-height: 1.3;
  }

  .stat-hint {
    color: #a8a8a8;
    font-size: 12px;
    margin-top: 2px;
  }

  .rank-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid #f4f4f4;
  }

  .rank-item:last-child {
    border-bottom: none;
  }

  .rank-index {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #f0f0f0;
    color: #8c8c8c;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
  }

  .rank-index.top {
    background: #531dab;
    color: #fff;
  }

  .rank-main {
    flex: 1;
    min-width: 0;
  }

  .rank-name {
    font-weight: 500;
    color: #262626;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .rank-sub {
    color: #999;
    font-size: 12px;
    margin-top: 2px;
  }

  .rank-profit {
    text-align: right;
    color: #dc2626;
    font-weight: 600;
  }

  .rank-profit-label {
    color: #999;
    font-size: 12px;
    font-weight: 400;
  }

  .profit-blocked {
    color: #bbb;
    text-decoration: line-through;
  }
</style>
