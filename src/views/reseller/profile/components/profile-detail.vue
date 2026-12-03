<!-- 分销商详情 -->
<template>
  <ele-modal
    :width="1000"
    title="分销商详情"
    :loading="loading"
    v-bind="modalProps"
    :body-style="{ maxHeight: '70vh', overflow: 'auto', paddingTop: '8px' }"
  >
    <template v-if="detail">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基础信息" name="base">
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="分销商ID">
              {{ detail.profile?.id }}
            </el-descriptions-item>
            <el-descriptions-item label="会员ID">
              {{ detail.profile?.memberId }}
            </el-descriptions-item>
            <el-descriptions-item label="会员账号">
              {{ detail.profile?.memberEmail || detail.member?.email || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="会员昵称">
              {{ detail.profile?.memberNickName || detail.member?.nickName || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="身份状态">
              <el-tag
                size="small"
                :type="profileStatusMap[detail.profile?.status]?.type"
              >
                {{ profileStatusMap[detail.profile?.status]?.label || detail.profile?.status }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="结算状态">
              <el-tag
                size="small"
                :type="settlementStatusMap[detail.profile?.settlementStatus]?.type"
              >
                {{ settlementStatusMap[detail.profile?.settlementStatus]?.label || detail.profile?.settlementStatus }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="默认加价">
              {{ formatMoney(detail.profile?.defaultMarkupPercent) }}%
            </el-descriptions-item>
            <el-descriptions-item label="最大加价">
              {{ formatMoney(detail.profile?.maxMarkupPercent) }}%
            </el-descriptions-item>
            <el-descriptions-item label="申请理由" :span="2">
              {{ detail.profile?.applyReason || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="拒绝/停用原因" :span="2">
              {{ detail.profile?.rejectReason || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="申请时间">
              {{ formatDateTime(detail.profile?.createTime) }}
            </el-descriptions-item>
            <el-descriptions-item label="审核时间">
              {{ formatDateTime(detail.profile?.reviewedAt) }}
            </el-descriptions-item>
          </el-descriptions>

          <div class="section-title">账户概览</div>
          <el-descriptions :column="4" border size="small">
            <el-descriptions-item label="可用余额">
              {{ formatMoney(detail.finance?.availableAmount) }}
            </el-descriptions-item>
            <el-descriptions-item label="锁定余额">
              {{ formatMoney(detail.finance?.lockedAmount) }}
            </el-descriptions-item>
            <el-descriptions-item label="负余额">
              {{ formatMoney(detail.finance?.negativeAmount) }}
            </el-descriptions-item>
            <el-descriptions-item label="累计利润">
              {{ formatMoney(detail.finance?.totalProfit) }}
            </el-descriptions-item>
            <el-descriptions-item label="累计提现">
              {{ formatMoney(detail.finance?.totalWithdrawn) }}
            </el-descriptions-item>
            <el-descriptions-item label="待处理提现">
              {{ detail.finance?.pendingWithdrawCount ?? 0 }} 笔
            </el-descriptions-item>
            <el-descriptions-item label="待提现金额" :span="2">
              {{ formatMoney(detail.finance?.pendingWithdrawAmount) }}
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="分销域名" name="domains">
          <el-table :data="detail.domains ?? []" size="small" border>
            <el-table-column prop="domain" label="域名" min-width="200" />
            <el-table-column label="类型" width="90" align="center">
              <template #default="{ row }">
                {{ row.type === 'subdomain' ? '系统子域' : '自定义域' }}
              </template>
            </el-table-column>
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="domainStatusMap[row.status]?.type">
                  {{ domainStatusMap[row.status]?.label || row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="主域名" width="80" align="center">
              <template #default="{ row }">
                <el-tag v-if="row.isPrimary === 1" size="small">主</el-tag>
                <span v-else>-</span>
              </template>
            </el-table-column>
            <el-table-column label="创建时间" width="170">
              <template #default="{ row }">
                {{ formatDateTime(row.createTime) }}
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="站点配置" name="site">
          <template v-if="detail.site">
            <el-descriptions :column="2" border size="small">
              <el-descriptions-item label="站点名称">
                {{ detail.site.siteName || '-' }}
              </el-descriptions-item>
              <el-descriptions-item label="主题色">
                <span class="color-dot" :style="{ background: detail.site.themeColor || '#531dab' }"></span>
                {{ detail.site.themeColor || '默认' }}
              </el-descriptions-item>
              <el-descriptions-item label="Logo" :span="2">
                <span class="break-all">{{ detail.site.logo || '-' }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="公告">
                {{ detail.site.announcementEnabled === 1 ? '已开启' : '未开启' }}
              </el-descriptions-item>
              <el-descriptions-item label="公告标题">
                {{ detail.site.announcementTitle || '-' }}
              </el-descriptions-item>
              <el-descriptions-item label="公告内容" :span="2">
                {{ detail.site.announcementContent || '-' }}
              </el-descriptions-item>
              <el-descriptions-item label="SEO关键词" :span="2">
                {{ detail.site.seoKeywords || '-' }}
              </el-descriptions-item>
              <el-descriptions-item label="SEO描述" :span="2">
                {{ detail.site.seoDescription || '-' }}
              </el-descriptions-item>
            </el-descriptions>
          </template>
          <el-empty v-else description="尚未配置分销站点" :image-size="70" />
        </el-tab-pane>

        <el-tab-pane label="最近订单" name="orders">
          <el-table :data="detail.orders ?? []" size="small" border>
            <el-table-column prop="orderId" label="订单号" min-width="170" />
            <el-table-column prop="productName" label="商品" min-width="150" show-overflow-tooltip />
            <el-table-column label="分销价" width="100" align="right">
              <template #default="{ row }">
                {{ formatMoney(row.resellerAmount) }}
              </template>
            </el-table-column>
            <el-table-column label="利润" width="100" align="right">
              <template #default="{ row }">
                {{ row.profitEligible === 1 ? formatMoney(row.profitAmount) : '不可结算' }}
              </template>
            </el-table-column>
            <el-table-column label="订单状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="orderStatusTagType(row.orderStatus)">
                  {{ orderStatusText(row.orderStatus) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="下单时间" width="170">
              <template #default="{ row }">
                {{ formatDateTime(row.orderCreateTime || row.createTime) }}
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="最近流水" name="ledger">
          <el-table :data="detail.ledger ?? []" size="small" border>
            <el-table-column label="类型" width="110">
              <template #default="{ row }">
                {{ ledgerTypeMap[row.type] || row.type }}
              </template>
            </el-table-column>
            <el-table-column label="金额" width="110" align="right">
              <template #default="{ row }">
                <span :style="{ color: Number(row.amount) < 0 ? '#f56c6c' : '#67c23a' }">
                  {{ formatMoney(row.amount) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag size="small" :type="ledgerStatusMap[row.status]?.type">
                  {{ ledgerStatusMap[row.status]?.label || row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="orderId" label="订单号" min-width="170" />
            <el-table-column label="时间" width="170">
              <template #default="{ row }">
                {{ formatDateTime(row.createTime) }}
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </template>
    <template #footer>
      <btn-items
        :items="[{ preset: 'cancel', title: '关闭', onClick: () => closeModal() }]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { getResellerProfile } from '@/api/reseller';
  import type { ResellerProfile } from '@/api/reseller/model';
  import {
    domainStatusMap,
    formatDateTime,
    formatMoney,
    ledgerStatusMap,
    ledgerTypeMap,
    profileStatusMap,
    settlementStatusMap
  } from '../../utils';

  const props = defineProps<{
    data?: ResellerProfile | null;
  }>();

  const { modalProps, closeModal } = useModal();
  const loading = ref(false);
  const activeTab = ref('base');
  const detail = ref<Record<string, any> | null>(null);

  const load = () => {
    if (!props.data?.id) {
      return;
    }
    loading.value = true;
    getResellerProfile(props.data.id)
      .then((data) => {
        loading.value = false;
        detail.value = data;
      })
      .catch((e) => {
        loading.value = false;
        EleMessage.error({ message: e.message, plain: true });
      });
  };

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

  const orderStatusTagType = (status?: number) => {
    if (status === 0 || status === 2) return 'warning';
    if (status === 1000 || status === 1001) return 'danger';
    return 'success';
  };

  onMounted(load);
</script>

<style scoped>
  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: #262626;
    margin: 18px 0 10px;
  }

  .break-all {
    word-break: break-all;
  }

  .color-dot {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    margin-right: 6px;
    vertical-align: -1px;
  }
</style>
