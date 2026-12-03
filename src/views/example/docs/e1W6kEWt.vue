<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="menuId"
      :columns="columns"
      :datasource="datasource"
      :default-expand-all="false"
      :pagination="false"
      @done="onDone"
    />
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { toTree } from 'ele-admin-plus';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格实例
  const tableRef = ref(null);

  // 表格列配置
  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center',
      showOverflowTooltip: true
    },
    {
      prop: 'title',
      label: '菜单名称',
      slot: 'title',
      showOverflowTooltip: true,
      minWidth: 160
    },
    {
      prop: 'path',
      label: '路由地址',
      showOverflowTooltip: true
    }
  ]);

  // 表格数据源
  const datasource = async ({ where }) => {
    const data = await listMenus({ ...where });
    return toTree({
      data,
      idField: 'menuId',
      parentIdField: 'parentId'
    });
  };

  /* 表格数据加载完成回调 */
  const onDone = ({ data }) => {
    // 例如展开 id 为 336 和 301 的行
    nextTick(() => {
      data.forEach((d) => {
        if ([336, 301].includes(d.menuId)) {
          tableRef.value?.toggleRowExpansion?.(d, true);
        }
      });
    });
  };
</script>
