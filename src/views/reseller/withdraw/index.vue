<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="会员邮箱 / 昵称 / 分销商ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="状态">
              <el-select v-model="where.status" placeholder="全部" clearable class="ele-fluid">
                <el-option
                  v-for="(item, key) in withdrawStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="方式">
              <el-select v-model="where.channel" placeholder="全部" clearable class="ele-fluid">
                <el-option value="alipay" label="支付宝" />
                <el-option value="usdt" label="USDT" />
                <el-option value="bank" label="银行卡" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="10" :md="24" :sm="24" :xs="24">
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

    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200] }"
        cache-key="resellerWithdrawTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '分销商 #' + row.resellerId }}
          </div>
        </template>
        <template #amount="{ row }">
          <span style="font-weight: 600; color: #f56c6c">
            {{ formatMoney(row.amount) }}
          </span>
        </template>
        <template #channel="{ row }">
          {{ channelLabel(row.channel) }}
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="withdrawStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ withdrawStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #rejectReason="{ row }">
          {{ row.rejectReason || '-' }}
        </template>
        <template #processedAt="{ row }">
          {{ formatDateTime(row.processedAt) }}
        </template>
        <template #createTime="{ row }">
          {{ formatDateTime(row.createTime) }}
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              {
                title: '确认打款',
                vIf: () => row.status === 'pending',
                onClick: () => doPay(row)
              },
              {
                title: '拒绝',
                vIf: () => row.status === 'pending',
                onClick: () => doReject(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    pageResellerWithdraws,
    payResellerWithdraw,
    rejectResellerWithdraw
  } from '@/api/reseller';
  import type {
    ResellerWithdrawParam,
    ResellerWithdrawRequest
  } from '@/api/reseller/model';
  import {
    formatDateTime,
    formatMoney,
    withdrawStatusMap
  } from '../utils';

  defineOptions({ name: 'ResellerWithdraw' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerWithdrawParam>({
    keyword: '',
    status: void 0,
    channel: void 0
  });

  const channelLabel = (channel?: string) => {
    if (channel === 'alipay') return '支付宝';
    if (channel === 'usdt') return 'USDT';
    if (channel === 'bank') return '银行卡';
    return channel || '-';
  };

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'memberEmail', label: '分销商', minWidth: 180, slot: 'member' },
    {
      prop: 'amount',
      label: '提现金额',
      width: 120,
      align: 'right',
      sortable: 'custom',
      slot: 'amount'
    },
    { prop: 'channel', label: '方式', width: 90, align: 'center', slot: 'channel' },
    { prop: 'account', label: '收款账户', minWidth: 180, showOverflowTooltip: true },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    { prop: 'rejectReason', label: '拒绝原因', minWidth: 140, slot: 'rejectReason' },
    {
      prop: 'processedAt',
      label: '处理时间',
      width: 170,
      slot: 'processedAt'
    },
    {
      prop: 'createTime',
      label: '申请时间',
      width: 170,
      sortable: 'custom',
      slot: 'createTime'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 140,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageResellerWithdraws({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.status = void 0;
    where.channel = void 0;
    search();
  };

  const reload = () => tableRef.value?.reload?.();

  const doPay = (row: ResellerWithdrawRequest) => {
    ElMessageBox.confirm(
      `确认已向该分销商打款 ¥${formatMoney(row.amount)} 吗？`,
      '确认打款',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        payResellerWithdraw(row.id as number)
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  const doReject = (row: ResellerWithdrawRequest) => {
    ElMessageBox.prompt('请输入拒绝原因', '拒绝提现', {
      inputPlaceholder: '请填写拒绝原因',
      draggable: true
    })
      .then(({ value }) => {
        if (!value?.trim()) {
          EleMessage.error({ message: '请填写拒绝原因', plain: true });
          return;
        }
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        rejectResellerWithdraw(row.id as number, value.trim())
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };
</script>
