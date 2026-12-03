<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="8" :md="10" :sm="14" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="会员邮箱 / 昵称 / 分销商ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="8" :md="12" :sm="24" :xs="24">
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
        row-key="resellerId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :where="where"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="resellerSiteConfigTable"
      >
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '会员 #' + row.memberId }}
          </div>
        </template>
        <template #profileStatus="{ row }">
          <el-tag
            size="small"
            :type="profileStatusMap[row.profileStatus]?.type"
            :disable-transitions="true"
          >
            {{ profileStatusMap[row.profileStatus]?.label || row.profileStatus }}
          </el-tag>
        </template>
        <template #siteName="{ row }">
          <span>{{ row.siteConfig?.siteName || '-' }}</span>
        </template>
        <template #configured="{ row }">
          <el-tag v-if="row.configured" size="small" type="success">已配置</el-tag>
          <el-tag v-else size="small" type="info">未配置</el-tag>
        </template>
        <template #theme="{ row }">
          <template v-if="row.siteConfig?.themeColor">
            <span
              class="color-dot"
              :style="{ background: row.siteConfig.themeColor }"
            ></span>
            {{ row.siteConfig.themeColor }}
          </template>
          <span v-else>-</span>
        </template>
        <template #action="{ row }">
          <btn-items
            type="link"
            :items="[
              {
                title: row.configured ? '编辑配置' : '配置站点',
                onClick: () => openEdit(row)
              },
              {
                title: '重置配置',
                vIf: () => !!row.configured,
                onClick: () => resetConfig(row)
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
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    pageResellerSiteConfigs,
    resetResellerSiteConfig
  } from '@/api/reseller';
  import type {
    ResellerSiteConfigParam,
    ResellerSiteConfigRow
  } from '@/api/reseller/model';
  import { profileStatusMap } from '../utils';

  defineOptions({ name: 'ResellerSiteConfig' });

  const { openModal } = useModal();
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerSiteConfigParam>({ keyword: '' });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    {
      prop: 'resellerId',
      label: '分销商ID',
      width: 100,
      align: 'center'
    },
    { prop: 'memberEmail', label: '会员', minWidth: 180, slot: 'member' },
    {
      prop: 'profileStatus',
      label: '身份状态',
      width: 100,
      align: 'center',
      slot: 'profileStatus'
    },
    {
      prop: 'siteConfig.siteName',
      label: '站点名称',
      minWidth: 140,
      slot: 'siteName'
    },
    { prop: 'themeColor', label: '主题色', width: 120, slot: 'theme' },
    {
      prop: 'configured',
      label: '配置状态',
      width: 100,
      align: 'center',
      slot: 'configured'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 160,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageResellerSiteConfigs({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    search();
  };

  const reload = () => tableRef.value?.reload?.();

  const openEdit = (row: ResellerSiteConfigRow) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/site-config-edit.vue'),
      componentProps: { data: row, onDone: reload }
    });
  };

  const resetConfig = (row: ResellerSiteConfigRow) => {
    ElMessageBox.confirm(
      '确定要重置该分销商的站点配置吗？重置后分销站将使用主站品牌信息。',
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        resetResellerSiteConfig(row.resellerId)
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

<style scoped>
  .color-dot {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    margin-right: 6px;
    vertical-align: -1px;
  }
</style>
