<template>
  <ele-page hide-footer>
    <ele-card bordered>
      <div class="indexnow-header">
        <div class="indexnow-header__title">IndexNow 批量收录</div>
        <div class="indexnow-header__desc">
          批量向 Bing / Yandex / Naver 等平台提交已激活分销域名。
          <span style="color: #999">
            Google 不支持 IndexNow，请使用 Search Console 提交 sitemap。
            提交成功仅表示网关已接收，最终收录以各平台为准。
          </span>
        </div>
      </div>

      <el-alert
        v-if="settings && !settings.storefrontConfigured"
        type="warning"
        :closable="false"
        show-icon
        title="未配置 INDEXNOW_STOREFRONT_URL，自动/手动提交都不会执行"
        style="margin-bottom: 16px"
      />
      <el-alert
        v-if="settings && !settings.secretConfigured"
        type="warning"
        :closable="false"
        show-icon
        title="未配置 INDEXNOW_SECRET（必须与 Nuxt 的 NUXT_INDEXNOW_SECRET 一致）"
        style="margin-bottom: 16px"
      />

      <el-form label-width="150px" @submit.prevent="">
        <el-form-item label="启用自动收录">
          <el-switch
            v-model="form.enabled"
            :active-value="1"
            :inactive-value="0"
          />
          <span class="indexnow-tip">
            关闭后定时任务和“立即批量提交”都不会执行
          </span>
        </el-form-item>
        <el-form-item label="执行方式">
          <el-radio-group v-model="form.scheduleMode">
            <el-radio value="daily">每天固定时间</el-radio>
            <el-radio value="interval">按间隔执行</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          v-if="form.scheduleMode === 'daily'"
          label="每天执行时间"
        >
          <el-time-picker
            v-model="form.dailyTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="选择时间"
            style="width: 160px"
          />
          <span class="indexnow-tip">
            按 Asia/Shanghai 时区；错过时间会在下次检查时补跑
          </span>
        </el-form-item>
        <el-form-item v-else label="执行间隔（分钟）">
          <el-input-number
            v-model="form.intervalMinutes"
            :min="5"
            :max="10080"
            :step="60"
          />
          <span class="indexnow-tip">1440 = 每天一次；最小 5 分钟</span>
        </el-form-item>
        <el-form-item label="包含主站">
          <el-switch
            v-model="form.includeMainSite"
            :active-value="1"
            :inactive-value="0"
          />
          <span class="indexnow-tip">
            主站域名：{{
              settings?.mainHosts?.length
                ? settings.mainHosts.join('、')
                : '未识别到，请配置 RESELLER_MAIN_HOSTS 或商店域名'
            }}
          </span>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="saving" @click="save">
            保存设置
          </el-button>
          <el-button
            type="primary"
            plain
            :loading="starting"
            :disabled="settings?.enabled !== 1"
            @click="runNow"
          >
            立即批量提交一次
          </el-button>
          <el-button @click="refreshAll">刷新</el-button>
          <span class="indexnow-tip">
            当前可提交域名：{{ settings?.activeDomains ?? 0 }} 个
          </span>
        </el-form-item>
      </el-form>
    </ele-card>

    <ele-card bordered style="margin-top: 16px">
      <div class="indexnow-header__title">运行记录</div>
      <el-table v-loading="runsLoading" :data="runs" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="触发方式" width="100">
          <template #default="{ row }">
            {{ triggerLabel(row.triggerType) }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <el-tag size="small" :type="statusType(row.status)">
              {{ statusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="total" label="域名数" width="90" />
        <el-table-column prop="success" label="成功" width="90" />
        <el-table-column prop="failed" label="失败" width="90" />
        <el-table-column prop="startedAt" label="开始时间" min-width="170" />
        <el-table-column prop="finishedAt" label="结束时间" min-width="170" />
        <el-table-column label="操作" width="110" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="selectRun(row)">
              查看明细
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="runPage"
        v-model:page-size="runLimit"
        :total="runTotal"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="loadRuns(true)"
        @size-change="onRunSizeChange"
      />
    </ele-card>

    <ele-card bordered style="margin-top: 16px">
      <div class="indexnow-header__title">
        提交明细
        <span v-if="selectedRunId" style="color: #999; font-size: 13px">
          批次 #{{ selectedRunId }}
        </span>
      </div>
      <el-table v-loading="logsLoading" :data="logs" style="width: 100%">
        <el-table-column prop="domain" label="域名" min-width="200" />
        <el-table-column label="分销商" min-width="180">
          <template #default="{ row }">
            {{ row.resellerId ? row.memberEmail || '-' : '主站' }}
          </template>
        </el-table-column>
        <el-table-column label="结果" width="100">
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="row.success === 1 ? 'success' : 'danger'"
            >
              {{ row.success === 1 ? '已提交' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submitted" label="提交数量" width="100" />
        <el-table-column
          prop="message"
          label="消息"
          min-width="240"
          show-overflow-tooltip
        />
        <el-table-column prop="createTime" label="时间" width="170" />
      </el-table>
      <el-pagination
        v-model:current-page="logPage"
        v-model:page-size="logLimit"
        :total="logTotal"
        :page-sizes="[20, 50, 100]"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="loadLogs"
        @size-change="onLogSizeChange"
      />
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { onBeforeUnmount, onMounted, reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import {
    getIndexNowSettings,
    pageIndexNowLogs,
    pageIndexNowRuns,
    runIndexNow,
    updateIndexNowSettings
  } from '@/api/indexnow';
  import type {
    IndexNowLog,
    IndexNowRun,
    IndexNowSettings,
    IndexNowSettingsSaveParam
  } from '@/api/indexnow/model';

  defineOptions({ name: 'SettingsIndexNow' });

  const settings = ref<IndexNowSettings | null>(null);
  const form = reactive<IndexNowSettingsSaveParam>({
    enabled: 0,
    scheduleMode: 'daily',
    dailyTime: '03:00',
    intervalMinutes: 1440,
    includeMainSite: 1
  });

  const saving = ref(false);
  const starting = ref(false);
  const runsLoading = ref(false);
  const logsLoading = ref(false);

  const runs = ref<IndexNowRun[]>([]);
  const runTotal = ref(0);
  const runPage = ref(1);
  const runLimit = ref(10);

  const logs = ref<IndexNowLog[]>([]);
  const logTotal = ref(0);
  const logPage = ref(1);
  const logLimit = ref(20);
  const selectedRunId = ref<number | undefined>(undefined);

  let pollTimer: ReturnType<typeof setInterval> | null = null;

  const statusMap: Record<string, { label: string; type: any }> = {
    running: { label: '执行中', type: 'warning' },
    success: { label: '成功', type: 'success' },
    partial: { label: '部分失败', type: 'warning' },
    failed: { label: '失败', type: 'danger' }
  };
  const statusLabel = (status: string) => statusMap[status]?.label || status;
  const statusType = (status: string) => statusMap[status]?.type || 'info';
  const triggerLabel = (trigger: string) =>
    trigger === 'schedule' ? '定时' : '手动';

  /** 查询设置；applyForm=false 时只刷新状态，不覆盖正在编辑的表单 */
  const loadSettings = async (applyForm = true) => {
    const data = await getIndexNowSettings();
    settings.value = data;
    if (applyForm) {
      form.enabled = data.enabled ?? 0;
      form.scheduleMode = data.scheduleMode || 'daily';
      form.dailyTime = data.dailyTime || '03:00';
      form.intervalMinutes = data.intervalMinutes || 1440;
      form.includeMainSite = data.includeMainSite ?? 1;
    }
    return data;
  };

  const loadRuns = async (keepSelection = false) => {
    runsLoading.value = true;
    try {
      const data = await pageIndexNowRuns({
        page: runPage.value,
        limit: runLimit.value
      });
      runs.value = data.list ?? [];
      runTotal.value = data.count ?? 0;
      if (!keepSelection) {
        const latest = runs.value[0];
        if (latest) {
          selectedRunId.value = latest.id;
          logPage.value = 1;
        }
      }
    } finally {
      runsLoading.value = false;
    }
  };

  const loadLogs = async () => {
    if (!selectedRunId.value) {
      logs.value = [];
      logTotal.value = 0;
      return;
    }
    logsLoading.value = true;
    try {
      const data = await pageIndexNowLogs({
        runId: selectedRunId.value,
        page: logPage.value,
        limit: logLimit.value
      });
      logs.value = data.list ?? [];
      logTotal.value = data.count ?? 0;
    } finally {
      logsLoading.value = false;
    }
  };

  const selectRun = async (run: IndexNowRun) => {
    selectedRunId.value = run.id;
    logPage.value = 1;
    await loadLogs();
  };

  const refreshAll = async () => {
    try {
      await loadSettings();
      await loadRuns(true);
      await loadLogs();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  };

  const save = async () => {
    saving.value = true;
    try {
      await updateIndexNowSettings({ ...form });
      EleMessage.success({ message: '保存成功', plain: true });
      await loadSettings();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      saving.value = false;
    }
  };

  const runNow = async () => {
    if (settings.value?.enabled !== 1) {
      EleMessage.warning({ message: '请先开启并保存功能', plain: true });
      return;
    }
    try {
      await ElMessageBox.confirm(
        '将立即向所有已激活分销域名提交一次 IndexNow，是否继续？',
        '立即批量提交',
        { type: 'warning', confirmButtonText: '提交', cancelButtonText: '取消' }
      );
    } catch {
      return;
    }
    starting.value = true;
    try {
      const run = await runIndexNow();
      selectedRunId.value = run.id;
      runPage.value = 1;
      logPage.value = 1;
      EleMessage.success({
        message: `任务已开始（批次 #${run.id}）`,
        plain: true
      });
      await loadRuns(true);
      await loadLogs();
      startPolling();
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      starting.value = false;
    }
  };

  const hasRunning = () => runs.value.some((run) => run.status === 'running');

  const stopPolling = () => {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  };

  const startPolling = () => {
    stopPolling();
    pollTimer = setInterval(async () => {
      try {
        await loadRuns(true);
        await loadLogs();
        const data = await loadSettings(false);
        if (!hasRunning() && !data.running) {
          stopPolling();
        }
      } catch {
        stopPolling();
      }
    }, 3000);
  };

  const onRunSizeChange = () => {
    runPage.value = 1;
    loadRuns(true);
  };

  const onLogSizeChange = () => {
    logPage.value = 1;
    loadLogs();
  };

  onMounted(async () => {
    try {
      await loadSettings();
      await loadRuns();
      await loadLogs();
      if (settings.value?.running || hasRunning()) {
        startPolling();
      }
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    }
  });

  onBeforeUnmount(stopPolling);
</script>

<style lang="scss" scoped>
  .indexnow-header {
    margin-bottom: 18px;
  }

  .indexnow-header__title {
    font-size: 17px;
    font-weight: 600;
  }

  .indexnow-header__desc {
    margin-top: 6px;
    color: #888;
    font-size: 13px;
  }

  .indexnow-tip {
    margin-left: 10px;
    color: #999;
    font-size: 13px;
  }
</style>
