<!-- 支付配置 -->
<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100, 200, 500] }"
        cache-key="SettingsPayConfigTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '新增支付',
                onClick: () => openEdit()
              }
            ]"
          />
        </template>
        <template #isDesktop="{ row }">
          <el-switch
            :model-value="row.isDesktop === 1"
            @change="(checked: boolean) => editPcStatus(checked, row)"
          />
        </template>
        <template #isMobile="{ row }">
          <el-switch
            :model-value="row.isMobile === 1"
            @change="(checked: boolean) => editMobileStatus(checked, row)"
          />
        </template>
        <template #status="{ row }">
          <el-switch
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
              {
                preset: 'del',
                onClick: () => confirmRemove(row)
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    pagePayConfigs,
    removePayConfig,
    updatePayConfigMobileStatus,
    updatePayConfigPcStatus,
    updatePayConfigStatus
  } from '@/api/settings/pay-config';
  import type {
    PayConfig,
    PayConfigParam
  } from '@/api/settings/pay-config/model';

  defineOptions({ name: 'SettingsPayConfig' });

  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      prop: 'name',
      label: '名称',
      width: 120,
      align: 'center'
    },
    {
      prop: 'driver',
      label: '驱动',
      width: 130
    },
    {
      prop: 'comment',
      label: '说明',
      minWidth: 260
    },
    {
      prop: 'isDesktop',
      label: '电脑端',
      width: 90,
      align: 'center',
      slot: 'isDesktop'
    },
    {
      prop: 'isMobile',
      label: '移动端',
      width: 90,
      align: 'center',
      slot: 'isMobile'
    },
    {
      prop: 'sortNumber',
      label: '排序',
      width: 80,
      align: 'center'
    },
    {
      prop: 'status',
      label: '状态',
      width: 80,
      align: 'center',
      slot: 'status'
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

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pagePayConfigs({ ...where, ...orders, ...pages });
  };

  /** 刷新表格 */
  const reload = (where?: PayConfigParam) => {
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: PayConfig) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/settings-pay-config-edit.vue'),
      componentProps: { data: row ?? null, onDone: () => reload() }
    });
  };

  /** 修改支付状态 */
  const editStatus = (checked: boolean, row: PayConfig) => {
    const status = checked ? 1 : 0;
    updatePayConfigStatus(row.id, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 修改电脑端状态 */
  const editPcStatus = (checked: boolean, row: PayConfig) => {
    const isDesktop = checked ? 1 : 0;
    updatePayConfigPcStatus(row.id, isDesktop)
      .then((msg) => {
        row.isDesktop = isDesktop;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 修改移动端状态 */
  const editMobileStatus = (checked: boolean, row: PayConfig) => {
    const isMobile = checked ? 1 : 0;
    updatePayConfigMobileStatus(row.id, isMobile)
      .then((msg) => {
        row.isMobile = isMobile;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 删除支付配置 */
  const confirmRemove = (row: PayConfig) => {
    ElMessageBox.confirm('确定要删除此支付方式吗？', '系统提示', {
      type: 'warning',
      draggable: true
    })
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        removePayConfig(row.id)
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
