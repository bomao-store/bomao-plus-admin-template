<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card header="发起对账">
      <el-form label-width="90px" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="上游连接" required>
              <el-select
                v-model="runForm.connectionId"
                placeholder="请选择"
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
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="对账类型">
              <el-select v-model="runForm.type" class="ele-fluid">
                <el-option
                  v-for="(label, key) in reconciliationTypeMap"
                  :key="key"
                  :value="key"
                  :label="label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="9" :md="12" :sm="24" :xs="24">
            <el-form-item label="时间范围" required>
              <el-date-picker
                v-model="runRange"
                type="datetimerange"
                value-format="YYYY-MM-DD HH:mm:ss"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                range-separator="至"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="24" :sm="24" :xs="24">
            <el-form-item label-width="0px">
              <el-button type="primary" :loading="running" @click="run">
                开始对账
              </el-button>
              <span style="margin-left: 10px; color: #999; font-size: 12px">
                对账在后台异步执行，请稍后刷新列表查看结果
              </span>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </ele-card>

    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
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
                  v-for="(item, key) in reconciliationStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="类型">
              <el-select
                v-model="where.type"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option
                  v-for="(label, key) in reconciliationTypeMap"
                  :key="key"
                  :value="key"
                  :label="label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="9" :md="24" :sm="24" :xs="24">
            <el-form-item label-width="0px">
              <btn-items
                :wrap="false"
                :items="[
                  { preset: 'search', onClick: () => search() },
                  { preset: 'reset', onClick: () => reset() },
                  { text: '刷新', onClick: () => search() }
                ]"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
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
        cache-key="integrationReconciliationTable"
      >
        <template #type="{ row }">
          {{ reconciliationTypeMap[row.type] || row.type }}
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="reconciliationStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ reconciliationStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #counts="{ row }">
          <div>共 {{ row.totalCount || 0 }} 笔</div>
          <div style="color: #999; font-size: 12px">
            匹配 {{ row.matchedCount || 0 }} · 差异
            <span :style="{ color: row.mismatchedCount ? '#f56c6c' : '#999' }">
              {{ row.mismatchedCount || 0 }}
            </span>
          </div>
        </template>
        <template #range="{ row }">
          {{ formatDateTime(row.timeRangeStart) }}
          <div style="color: #999; font-size: 12px">
            至 {{ formatDateTime(row.timeRangeEnd) }}
          </div>
        </template>
        <template #finishedAt="{ row }">
          {{ formatDateTime(row.finishedAt) }}
        </template>
        <template #action="{ row }">
          <el-button link type="primary" @click="openDetail(row)">
            查看差异
          </el-button>
        </template>
      </ele-pro-table>
    </ele-card>

    <el-dialog v-model="detailVisible" title="对账结果" width="1100px">
      <template v-if="detail">
        <el-descriptions :column="4" border size="small">
          <el-descriptions-item label="连接">
            {{ detail.connectionName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="类型">
            {{ reconciliationTypeMap[detail.type] || detail.type }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag
              size="small"
              :type="reconciliationStatusMap[detail.status]?.type"
              :disable-transitions="true"
            >
              {{ reconciliationStatusMap[detail.status]?.label || detail.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="差异数">
            <span
              :style="{ color: detail.mismatchedCount ? '#f56c6c' : '#67c23a' }"
            >
              {{ detail.mismatchedCount || 0 }} / {{ detail.totalCount || 0 }}
            </span>
          </el-descriptions-item>
        </el-descriptions>
        <el-table
          :data="detail.items || []"
          style="margin-top: 16px"
          max-height="420"
          size="small"
        >
          <el-table-column prop="procurementOrderId" label="采购单" width="80" />
          <el-table-column prop="localOrderNo" label="本地订单" min-width="150" />
          <el-table-column
            prop="upstreamOrderNo"
            label="上游订单"
            min-width="130"
          />
          <el-table-column prop="localStatus" label="本地状态" width="110" />
          <el-table-column
            prop="upstreamStatus"
            label="上游状态"
            width="110"
          />
          <el-table-column label="本地金额" width="100">
            <template #default="{ row }">
              {{ formatMoney(row.localAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="上游金额" width="100">
            <template #default="{ row }">
              {{ formatMoney(row.upstreamAmount) }}
            </template>
          </el-table-column>
          <el-table-column prop="mismatchType" label="差异类型" width="120" />
          <el-table-column label="处理状态" width="110">
            <template #default="{ row }">
              <el-tag
                size="small"
                :type="row.resolved ? 'success' : 'warning'"
                :disable-transitions="true"
              >
                {{ row.resolved ? '已处理' : '待处理' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" min-width="140" />
          <el-table-column label="操作" width="90" align="center">
            <template #default="{ row }">
              <el-button
                v-if="!row.resolved"
                link
                type="primary"
                @click="resolveItem(row)"
              >
                处理
              </el-button>
            </template>
          </el-table-column>
        </el-table>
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
    getReconciliationJob,
    pageConnections,
    pageReconciliationJobs,
    resolveReconciliationItem,
    runReconciliation
  } from '@/api/integration';
  import type {
    ReconciliationItem,
    ReconciliationJob,
    ReconciliationParam,
    SiteConnection
  } from '@/api/integration/model';
  import {
    formatDateTime,
    formatMoney,
    reconciliationStatusMap,
    reconciliationTypeMap
  } from '../utils';

  defineOptions({ name: 'IntegrationReconciliation' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const connections = ref<SiteConnection[]>([]);
  const running = ref(false);
  const detailVisible = ref(false);
  const detail = ref<ReconciliationJob | null>(null);

  const runForm = reactive<{
    connectionId?: number;
    type: string;
  }>({
    connectionId: void 0,
    type: 'full'
  });
  const runRange = ref<[string, string] | null>(null);

  const where = reactive<ReconciliationParam>({
    connectionId: void 0,
    status: void 0,
    type: void 0
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    {
      prop: 'connectionName',
      label: '连接',
      minWidth: 160
    },
    { prop: 'type', label: '类型', width: 110, slot: 'type' },
    { prop: 'status', label: '状态', width: 100, align: 'center', slot: 'status' },
    { prop: 'totalCount', label: '统计', width: 150, slot: 'counts' },
    { prop: 'timeRangeStart', label: '对账区间', minWidth: 230, slot: 'range' },
    {
      prop: 'finishedAt',
      label: '完成时间',
      width: 170,
      slot: 'finishedAt'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 120,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageReconciliationJobs({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload({ page: 1 });
  };

  const reset = () => {
    where.connectionId = void 0;
    where.status = void 0;
    where.type = void 0;
    search();
  };

  const run = async () => {
    if (!runForm.connectionId) {
      EleMessage.warning({ message: '请选择上游连接', plain: true });
      return;
    }
    if (!runRange.value || runRange.value.length !== 2) {
      EleMessage.warning({ message: '请选择对账时间范围', plain: true });
      return;
    }
    running.value = true;
    try {
      await runReconciliation({
        connectionId: runForm.connectionId,
        type: runForm.type,
        timeRangeStart: runRange.value[0],
        timeRangeEnd: runRange.value[1]
      });
      EleMessage.success({ message: '对账任务已创建', plain: true });
      search();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      running.value = false;
    }
  };

  const openDetail = async (row: ReconciliationJob) => {
    try {
      detail.value = await getReconciliationJob(row.id as number);
      detailVisible.value = true;
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const resolveItem = async (row: ReconciliationItem) => {
    try {
      const result = await ElMessageBox.prompt(
        '请填写处理备注（例如：已人工补单 / 已向上游申请退款）',
        '处理对账差异',
        {
          inputPlaceholder: '处理备注',
          inputValidator: (value) =>
            !value || !value.trim() ? '请填写备注' : true
        }
      );
      await resolveReconciliationItem(row.id as number, result.value.trim());
      EleMessage.success({ message: '处理成功', plain: true });
      if (detail.value?.id) {
        detail.value = await getReconciliationJob(detail.value.id);
      }
      search();
    } catch (e: any) {
      if (e !== 'cancel' && e !== 'close') {
        EleMessage.error({ message: e.message || String(e), plain: true });
      }
    }
  };

  onMounted(async () => {
    try {
      const page = await pageConnections({ page: 1, limit: 100 });
      connections.value = page.list;
    } catch {
      // Filter options are best-effort.
    }
  });
</script>
