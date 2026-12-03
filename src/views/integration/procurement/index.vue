<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="80px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="连接">
              <el-select
                v-model="where.connectionId"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="item in connections"
                  :key="item.id"
                  :value="item.id"
                  :label="item.name"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="状态">
              <el-select
                v-model="where.status"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="(item, key) in procurementStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="本地订单号">
              <el-input
                v-model.trim="where.localOrderNo"
                placeholder="本地订单号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="上游订单号">
              <el-input
                v-model.trim="where.upstreamOrderNo"
                placeholder="上游订单号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="24" :sm="24" :xs="24">
            <el-form-item label-width="0px">
              <btn-items
                :wrap="false"
                :items="[
                  { preset: 'search', onClick: () => search() },
                  { preset: 'reset', onClick: () => reset() }
                ]"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </ele-card>

    <ele-card>
      <el-row :gutter="16">
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">采购单总数</div>
            <div class="stat-value">{{ stats.total || 0 }}</div>
          </div>
        </el-col>
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">待提交 / 提交中</div>
            <div class="stat-value">
              {{
                (stats.byStatus?.pending || 0) +
                (stats.byStatus?.submitting || 0)
              }}
            </div>
          </div>
        </el-col>
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">已接单</div>
            <div class="stat-value">{{ stats.byStatus?.accepted || 0 }}</div>
          </div>
        </el-col>
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">异常 / 退款</div>
            <div class="stat-value">
              {{
                (stats.byStatus?.failed || 0) +
                (stats.byStatus?.rejected || 0) +
                (stats.byStatus?.refund_pending || 0) +
                (stats.byStatus?.refunded || 0)
              }}
            </div>
          </div>
        </el-col>
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">上游采购金额</div>
            <div class="stat-value">{{ formatMoney(stats.upstreamTotal) }}</div>
          </div>
        </el-col>
        <el-col :lg="4" :md="8" :sm="12" :xs="12">
          <div class="stat-item">
            <div class="stat-label">本地销售金额</div>
            <div class="stat-value">{{ formatMoney(stats.localTotal) }}</div>
          </div>
        </el-col>
      </el-row>
    </ele-card>

    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="integrationProcurementTable"
      >
        <template #order="{ row }">
          <div style="font-family: monospace">{{ row.localOrderNo }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.productName || '-' }}
            <span v-if="row.categoryName"> / {{ row.categoryName }}</span>
          </div>
          <div style="color: #999; font-size: 12px">
            {{ row.buyerNickName || row.buyerEmail || '-' }}
          </div>
        </template>
        <template #upstream="{ row }">
          <div>{{ row.connectionName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.upstreamOrderNo || row.upstreamOrderId || '尚未提交' }}
          </div>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="procurementStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ procurementStatusMap[row.status]?.label || row.status }}
          </el-tag>
          <div
            v-if="row.errorMessage"
            style="color: #f56c6c; font-size: 12px; margin-top: 4px"
          >
            {{ row.errorMessage }}
          </div>
        </template>
        <template #amount="{ row }">
          <div>上游 {{ formatMoney(row.upstreamAmount) }}</div>
          <div style="color: #999; font-size: 12px">
            本地 {{ formatMoney(row.localSellAmount) }}
          </div>
        </template>
        <template #retry="{ row }">
          <div>第 {{ row.retryCount || 0 }} 次</div>
          <div style="color: #999; font-size: 12px">
            {{ row.nextRetryAt ? formatDateTime(row.nextRetryAt) : '' }}
          </div>
        </template>
        <template #createTime="{ row }">
          {{ formatDateTime(row.createTime) }}
        </template>
        <template #action="{ row }">
          <el-button link type="primary" @click="openDetail(row)">详情</el-button>
          <el-button
            v-if="['failed', 'rejected'].includes(row.status)"
            link
            type="primary"
            @click="retry(row)"
          >
            重试
          </el-button>
          <el-button
            v-if="['pending', 'failed', 'rejected', 'accepted'].includes(row.status)"
            link
            type="danger"
            @click="cancel(row)"
          >
            取消
          </el-button>
        </template>
      </ele-pro-table>
    </ele-card>

    <el-dialog v-model="detailVisible" title="采购单详情" width="760px">
      <template v-if="detail">
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="采购单ID">
            {{ detail.id }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              size="small"
              :type="procurementStatusMap[detail.status]?.type"
              :disable-transitions="true"
            >
              {{ procurementStatusMap[detail.status]?.label || detail.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="本地订单">
            {{ detail.localOrderNo }}
          </el-descriptions-item>
          <el-descriptions-item label="上游订单">
            {{ detail.upstreamOrderNo || detail.upstreamOrderId || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="上游金额">
            {{ formatMoney(detail.upstreamAmount) }}
            {{ detail.upstreamCurrency }}
          </el-descriptions-item>
          <el-descriptions-item label="本地金额">
            {{ formatMoney(detail.localSellAmount) }} {{ detail.currency }}
          </el-descriptions-item>
          <el-descriptions-item label="连接">
            {{ detail.connectionName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="Trace ID">
            {{ detail.traceId || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="商品">
            {{ detail.productName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="买家">
            {{ detail.buyerNickName || detail.buyerEmail || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">
            {{ formatDateTime(detail.createTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="更新时间">
            {{ formatDateTime(detail.updateTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="错误信息" :span="2">
            {{ detail.errorMessage || '-' }}
          </el-descriptions-item>
        </el-descriptions>
        <div style="margin-top: 16px">
          <div style="margin-bottom: 8px; font-weight: 600">
            上游交付内容
            <el-button
              v-if="detail.upstreamPayloadLineCount"
              link
              type="primary"
              style="margin-left: 8px"
              @click="downloadPayload(detail.id as number)"
            >
              下载
            </el-button>
          </div>
          <el-input
            :model-value="detail.upstreamPayload || '暂无交付内容'"
            type="textarea"
            :rows="8"
            readonly
          />
        </div>
      </template>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </ele-page>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    cancelProcurement,
    downloadProcurementPayload,
    getProcurement,
    getProcurementStats,
    pageConnections,
    pageProcurements,
    retryProcurement
  } from '@/api/integration';
  import type {
    ProcurementOrder,
    ProcurementParam,
    ProcurementStats,
    SiteConnection
  } from '@/api/integration/model';
  import {
    formatDateTime,
    formatMoney,
    procurementStatusMap
  } from '../utils';

  defineOptions({ name: 'IntegrationProcurement' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const connections = ref<SiteConnection[]>([]);
  const where = reactive<ProcurementParam>({
    connectionId: void 0,
    status: void 0,
    localOrderNo: '',
    upstreamOrderNo: ''
  });
  const stats = ref<ProcurementStats>({
    byStatus: {},
    total: 0,
    upstreamTotal: 0,
    localTotal: 0
  });
  const detailVisible = ref(false);
  const detail = ref<ProcurementOrder | null>(null);

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'localOrderNo', label: '本地订单 / 商品', minWidth: 260, slot: 'order' },
    {
      prop: 'connectionName',
      label: '上游 / 订单号',
      minWidth: 200,
      slot: 'upstream'
    },
    { prop: 'status', label: '状态', width: 150, slot: 'status' },
    { prop: 'upstreamAmount', label: '金额', width: 140, slot: 'amount' },
    { prop: 'retryCount', label: '重试', width: 160, slot: 'retry' },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 170,
      slot: 'createTime'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 170,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageProcurements({ ...where, ...orders, ...pages });
  };

  const loadStats = async () => {
    try {
      stats.value = await getProcurementStats({ ...where });
    } catch {
      // Statistics are non-blocking; a failed request should not hide the table.
    }
  };

  const search = () => {
    tableRef.value?.reload({ page: 1 });
    loadStats();
  };

  const reset = () => {
    where.connectionId = void 0;
    where.status = void 0;
    where.localOrderNo = '';
    where.upstreamOrderNo = '';
    search();
  };

  const openDetail = async (row: ProcurementOrder) => {
    try {
      detail.value = await getProcurement(row.id as number);
      detailVisible.value = true;
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const retry = async (row: ProcurementOrder) => {
    try {
      const message = await retryProcurement(row.id as number);
      EleMessage.success({ message: message || '已重新提交', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const cancel = (row: ProcurementOrder) => {
    ElMessageBox.confirm(
      '取消后该采购单不会再向上游提交。若已接单，会尝试取消上游订单。确定继续？',
      '取消采购单',
      { type: 'warning' }
    )
      .then(async () => {
        try {
          const message = await cancelProcurement(row.id as number);
          EleMessage.success({ message: message || '已取消', plain: true });
          search();
        } catch (e: any) {
          EleMessage.error({ message: e.message, plain: true });
        }
      })
      .catch(() => {});
  };

  const downloadPayload = async (id: number) => {
    try {
      await downloadProcurementPayload(id);
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  onMounted(async () => {
    try {
      const page = await pageConnections({ page: 1, limit: 100 });
      connections.value = page.list;
    } catch {
      // Filter options are best-effort.
    }
    loadStats();
  });
</script>

<style scoped>
  .stat-item {
    padding: 8px 0 16px;
  }
  .stat-label {
    color: #999;
    font-size: 12px;
    margin-bottom: 6px;
  }
  .stat-value {
    font-size: 20px;
    font-weight: 600;
  }
</style>
