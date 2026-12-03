<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="72px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="关键词">
              <el-input
                v-model.trim="where.keyword"
                placeholder="域名 / 会员邮箱 / 昵称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="类型">
              <el-select v-model="where.type" placeholder="全部" clearable class="ele-fluid">
                <el-option value="subdomain" label="系统子域" />
                <el-option value="custom" label="自定义域" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="状态">
              <el-select v-model="where.status" placeholder="全部" clearable class="ele-fluid">
                <el-option value="pending_review" label="待审核" />
                <el-option value="active" label="已生效" />
                <el-option value="disabled" label="已停用" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="4" :md="8" :sm="12" :xs="24">
            <el-form-item label="验证">
              <el-select
                v-model="where.verificationStatus"
                placeholder="全部"
                clearable
                class="ele-fluid"
              >
                <el-option value="pending" label="待验证" />
                <el-option value="verified" label="已验证" />
                <el-option value="failed" label="验证失败" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="24" :sm="24" :xs="24">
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
        cache-key="resellerDomainTable"
      >
        <template #domain="{ row }">
          <div>
            <el-tag
              v-if="row.isPrimary === 1"
              size="small"
              type="success"
              style="margin-right: 6px"
            >
              主
            </el-tag>
            <span>{{ row.domain }}</span>
          </div>
          <div style="color: #999; font-size: 12px">
            {{ row.type === 'subdomain' ? '系统子域名' : '自定义域名' }}
          </div>
        </template>
        <template #member="{ row }">
          <div>{{ row.memberNickName || '-' }}</div>
          <div style="color: #999; font-size: 12px">
            {{ row.memberEmail || '会员 #' + row.resellerId }}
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
        <template #verificationStatus="{ row }">
          <el-tag
            size="small"
            :type="verifyStatusMap[row.verificationStatus]?.type"
            :disable-transitions="true"
          >
            {{ verifyStatusMap[row.verificationStatus]?.label || row.verificationStatus }}
          </el-tag>
        </template>
        <template #status="{ row }">
          <el-tag
            size="small"
            :type="domainStatusMap[row.status]?.type"
            :disable-transitions="true"
          >
            {{ domainStatusMap[row.status]?.label || row.status }}
          </el-tag>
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
  import { EleMessage } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    approveResellerDomain,
    disableResellerDomain,
    pageResellerDomains,
    setPrimaryResellerDomain
  } from '@/api/reseller';
  import type {
    ResellerDomain,
    ResellerDomainParam
  } from '@/api/reseller/model';
  import {
    domainStatusMap,
    formatDateTime,
    profileStatusMap,
    verifyStatusMap
  } from '../utils';

  defineOptions({ name: 'ResellerDomain' });

  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  const where = reactive<ResellerDomainParam>({
    keyword: '',
    type: void 0,
    status: void 0,
    verificationStatus: void 0
  });

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    { prop: 'id', label: 'ID', width: 70, align: 'center' },
    { prop: 'domain', label: '域名', minWidth: 210, slot: 'domain' },
    { prop: 'memberEmail', label: '分销商', minWidth: 180, slot: 'member' },
    {
      prop: 'profileStatus',
      label: '分销商状态',
      width: 110,
      align: 'center',
      slot: 'profileStatus'
    },
    {
      prop: 'verificationStatus',
      label: '验证状态',
      width: 100,
      align: 'center',
      slot: 'verificationStatus'
    },
    {
      prop: 'status',
      label: '域名状态',
      width: 100,
      align: 'center',
      slot: 'status'
    },
    {
      prop: 'createTime',
      label: '提交时间',
      width: 170,
      sortable: 'custom',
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
    return pageResellerDomains({ ...where, ...orders, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { ...where }, page: 1 });
  };

  const reset = () => {
    where.keyword = '';
    where.type = void 0;
    where.status = void 0;
    where.verificationStatus = void 0;
    search();
  };

  const reload = () => tableRef.value?.reload?.();

  const confirmAction = (
    message: string,
    request: () => Promise<string>
  ) => {
    ElMessageBox.confirm(message, '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        request()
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

  const getActionItems = (row: ResellerDomain) => {
    const items: Record<string, any>[] = [];
    if (
      ['pending_review', 'disabled'].includes(row.status as string) &&
      row.profileStatus === 'active'
    ) {
      items.push({
        title: '审核通过',
        onClick: () =>
          confirmAction('确定要通过该域名审核吗？', () =>
            approveResellerDomain(row.id as number)
          )
      });
    }
    if (row.status === 'active' && row.isPrimary !== 1) {
      items.push({
        title: '设为主域名',
        onClick: () =>
          confirmAction('确定要将该域名设为分销商主域名吗？', () =>
            setPrimaryResellerDomain(row.id as number)
          )
      });
    }
    if (row.status !== 'disabled') {
      items.push({
        title: '停用',
        onClick: () =>
          confirmAction('确定要停用该域名吗？', () =>
            disableResellerDomain(row.id as number)
          )
      });
    }
    if (!items.length) {
      items.push({ title: '暂无操作', disabled: true });
    }
    return items;
  };
</script>
