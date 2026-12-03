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
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="身份状态">
              <el-select v-model="where.status" placeholder="全部" clearable class="ele-fluid">
                <el-option
                  v-for="(item, key) in profileStatusMap"
                  :key="key"
                  :value="key"
                  :label="item.label"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="5" :md="8" :sm="12" :xs="24">
            <el-form-item label="结算状态">
              <el-select
                v-model="where.settlementStatus"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option value="normal" label="正常结算" />
                <el-option value="frozen" label="结算冻结" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="8" :md="24" :sm="24" :xs="24">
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
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="resellerProfileTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '会员 #' + row.memberId }}
          </div>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="profileStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ profileStatusMap[row.status]?.label || row.status }}
          </el-tag>
        </template>
        <template #settlement="{ row }">
          <el-tag
            size="small"
            :type="settlementStatusMap[row.settlementStatus]?.type"
            :disable-transitions="true"
          >
            {{ settlementStatusMap[row.settlementStatus]?.label || row.settlementStatus }}
          </el-tag>
        </template>
        <template #markup="{ row }">
          <span>{{ formatMoney(row.defaultMarkupPercent) }}%</span>
          <span v-if="Number(row.maxMarkupPercent) > 0" style="color: #999">
            / {{ formatMoney(row.maxMarkupPercent) }}%
          </span>
          <span v-else style="color: #999"> / 不限</span>
        </template>
        <template #domains="{ row }">
          <span>{{ row.domainCount ?? 0 }}</span>
          <el-tag
            v-if="row.siteConfigured"
            size="small"
            type="success"
            style="margin-left: 6px"
          >
            站点已配置
          </el-tag>
        </template>
        <template #indexnow="{ row }">
          <el-switch
            :model-value="row.indexnowEnabled === 1"
            @change="(checked: boolean) => toggleIndexNow(row, checked)"
          />
        </template>
        <template #createTime="{ row }">
          {{ formatDateTime(row.createTime) }}
        </template>
        <template #action="{ row }">
          <btn-items divider type="link" :items="getActionItems(row)" />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import type {
    ButtonItem,
    ButtonDropdownItem
  } from 'ele-admin-plus/es/ele-buttons/types';
  import {
    assignResellerSubdomain,
    pageResellerProfiles,
    restoreResellerProfile
  } from '@/api/reseller';
  import { updateResellerIndexNow } from '@/api/indexnow';
  import type {
    ResellerProfile,
    ResellerProfileParam
  } from '@/api/reseller/model';
  import {
    formatDateTime,
    formatMoney,
    profileStatusMap,
    settlementStatusMap
  } from '../utils';

  defineOptions({ name: 'ResellerProfile' });

  const { openModal } = useModal();
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerProfileParam>({
    keyword: '',
    status: void 0,
    settlementStatus: void 0
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    {
      prop: 'memberEmail',
      label: '会员',
      minWidth: 180,
      slot: 'member'
    },
    {
      prop: 'status',
      label: '身份状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'settlementStatus',
      label: '结算状态',
      width: 100,
      align: 'center',
      slot: 'settlement'
    },
    {
      prop: 'defaultMarkupPercent',
      label: '加价比例',
      width: 120,
      align: 'center',
      slot: 'markup'
    },
    {
      prop: 'domainCount',
      label: '域名/站点',
      width: 140,
      slot: 'domains'
    },
    {
      prop: 'indexnowEnabled',
      label: 'IndexNow',
      width: 100,
      align: 'center',
      slot: 'indexnow'
    },
    {
      prop: 'orderCount',
      label: '订单数',
      width: 80,
      align: 'center'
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
    return pageResellerProfiles({ ...where, ...orders, ...pages });
  };

  /** 单个分销商的 IndexNow 开关 */
  const toggleIndexNow = (row: ResellerProfile, checked: boolean) => {
    const enabled = checked ? 1 : 0;
    updateResellerIndexNow(row.id as number, enabled)
      .then(() => {
        row.indexnowEnabled = enabled;
        EleMessage.success({
          message: 'IndexNow 设置已更新',
          plain: true
        });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.status = void 0;
    where.settlementStatus = void 0;
    search();
  };

  const reload = () => {
    tableRef.value?.reload?.();
  };

  const getActionItems = (row: ResellerProfile) => {
    const items: (ButtonItem | ButtonDropdownItem)[] = [
      {
        title: '详情',
        onClick: () => openModal({
          custom: true,
          asyncComponent: () => import('./components/profile-detail.vue'),
          componentProps: { data: row }
        })
      }
    ];
    if (['pending_review', 'rejected'].includes(row.status as string)) {
      items.push({
        title: '审核通过',
        onClick: () => openModal({
          custom: true,
          asyncComponent: () => import('./components/profile-approve.vue'),
          componentProps: { data: row, onDone: reload }
        })
      });
    }
    if (row.status === 'pending_review') {
      items.push({
        title: '拒绝申请',
        onClick: () => openModal({
          custom: true,
          asyncComponent: () => import('./components/profile-reason.vue'),
          componentProps: { data: row, mode: 'reject', onDone: reload }
        })
      });
    }
    items.push({
      title: '运营配置',
      onClick: () => openModal({
        custom: true,
        asyncComponent: () => import('./components/profile-config.vue'),
        componentProps: { data: row, onDone: reload }
      })
    });
    if (row.status === 'active' || row.status === 'disabled') {
      items.push({
        title: '分配子域名',
        onClick: () => handleSubdomain(row)
      });
    }
    if (row.status === 'disabled') {
      items.push({
        title: '恢复分销商',
        onClick: () => handleRestore(row)
      });
    } else {
      items.push({
        title: '停用',
        onClick: () => openModal({
          custom: true,
          asyncComponent: () => import('./components/profile-reason.vue'),
          componentProps: { data: row, mode: 'disable', onDone: reload }
        })
      });
    }
    return items;
  };

  const handleSubdomain = (row: ResellerProfile) => {
    ElMessageBox.prompt('请输入子域名前缀或完整子域名', '分配系统子域名', {
      inputPlaceholder: '例如 shop',
      draggable: true
    })
      .then(({ value }) => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        assignResellerSubdomain(row.id as number, value)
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

  const handleRestore = (row: ResellerProfile) => {
    ElMessageBox.confirm('确定要恢复该分销商吗？', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        restoreResellerProfile(row.id as number)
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
