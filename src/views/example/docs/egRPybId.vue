<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      v-model:selections="selections"
      class="sys-user-table"
      @cell-click="onCellClick"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格列配置 */
  const columns = ref([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center'
    },
    {
      prop: 'username',
      label: '用户账号'
    },
    {
      prop: 'nickname',
      label: '用户名'
    }
  ]);

  /** 表格选中数据 */
  const selections = ref([]);

  /** 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /** 表格单元格点击事件 */
  const onCellClick = (row, column) => {
    if (column.type === 'selection') {
      selections.value = [row]; // 设置选中数据(单选效果)
      // v-model:selections 改变后表格自动选中是 v1.1.6 新增
      // 之前版本需要通过 ref 调用 toggleRowSelection 方法选中
      // 所以之前版本实现单选需要先调用 clearSelection 方法清空
    }
  };
</script>

<style lang="scss" scoped>
  .sys-user-table :deep(.el-table) {
    /* 去掉表头全选框 */
    .el-table__header-wrapper .el-table-column--selection .el-checkbox {
      display: none;
    }

    /* 禁止复选框点击, 从而实现只能通过 cellClick 事件选中 */
    .el-table__body-wrapper .el-table-column--selection {
      cursor: pointer;

      .el-checkbox {
        pointer-events: none;
      }
    }
  }
</style>
