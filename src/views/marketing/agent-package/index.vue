<template>
  <ele-page hide-footer flex-table="auto">
    <agent-package-search @search="(where) => reload(where, 1)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="agentId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :highlight-current-row="true"
        cache-key="MarketingAgentPackageTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '添加套餐',
                onClick: () => openEdit()
              },
              { preset: 'del', onClick: () => remove() }
            ]"
          />
        </template>
        <template #status="{ row }">
          <el-switch
            size="small"
            :model-value="row.status === 1"
            @change="(checked: boolean) => editStatus(checked, row)"
          />
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              { preset: 'edit', onClick: () => openEdit(row) },
              { preset: 'del', onClick: () => remove(row) }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import AgentPackageSearch from './components/agent-package-search.vue';
  import {
    pageAgentPackages,
    removeAgentPackage,
    removeAgentPackages,
    updateAgentPackageStatus
  } from '@/api/marketing/agent-package';
  import type {
    AgentPackage,
    AgentPackageParam
  } from '@/api/marketing/agent-package/model';

  defineOptions({ name: 'MarketingAgentPackage' });

  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      showOverflowTooltip: false
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'packageName',
      label: '套餐名称',
      minWidth: 120
    },
    {
      prop: 'description',
      label: '描述',
      minWidth: 180
    },
    {
      prop: 'price',
      label: '价格',
      width: 120,
      align: 'center'
    },
    {
      prop: 'costPrice',
      label: '原价',
      width: 120,
      align: 'center'
    },
    {
      prop: 'billingCycleDays',
      label: '开通时间',
      width: 120,
      align: 'center'
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '上架' : '下架')
    },
    {
      prop: 'createTime',
      label: '创建时间',
      sortable: 'custom',
      width: 180,
      align: 'center',
      formatter: (row) =>
        row.createTime
          ? dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss')
          : ''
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

  /** 表格选中数据 */
  const selections = ref<AgentPackage[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageAgentPackages({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: AgentPackageParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: AgentPackage) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/agent-package-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: AgentPackage) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      `确定要删除“${rows.map((d) => d.packageName).join(', ')}”吗?`,
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request = row
          ? removeAgentPackage(row.agentId)
          : removeAgentPackages(rows.map((d) => d.agentId));
        request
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

  /** 修改会员套餐状态 */
  const editStatus = (checked: boolean, row: AgentPackage) => {
    const status = checked ? 1 : 0;
    updateAgentPackageStatus(row.agentId, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
