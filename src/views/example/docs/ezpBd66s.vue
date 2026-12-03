<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
    <div>
      <el-button @click="printData">直接打印</el-button>
      <el-button @click="exportData">直接导出</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格组件 */
  const tableRef = ref(null);

  /** 表格列配置 */
  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center'
    },
    {
      label: '用户账号',
      prop: 'username',
      sortable: 'custom'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: 'custom'
    }
  ]);

  /** 表格数据源 */
  const datasource = ({ pages, orders }) => {
    return pageUsers({ ...orders, ...pages });
  };

  /** 直接打印 */
  const printData = () => {
    const data = tableRef.value?.getData?.() || [];
    tableRef.value?.printData?.({
      data: data, // 打印的数据
      columns: columns.value, // 打印的列, 可不写, 不写就会取表格的 columns
      showHeader: true, // 是否打印表头
      showFooter: false, // 是否打印表尾
      showTreeIndex: false, // 是否展示层级序号
      dataType: 'pageData' // 数据的来源类型, 可不写, 会传递给 beforePrint
    });
  };

  /** 直接导出 */
  const exportData = () => {
    const data = tableRef.value?.getData?.() || [];
    tableRef.value?.exportData?.({
      data: data, // 导出的数据
      columns: [
        // 打印的列, 可不写, 不写就会取表格的 columns
        // 也可以重新指定, 例如去掉操作列
        ...columns.value.filter((c) => c.columnKey !== 'action')
      ],
      showHeader: true, // 是否打印表头
      showFooter: false, // 是否打印表尾
      showTreeIndex: false, // 是否展示层级序号
      fileName: '用户数据', // 导出的文件名
      dataType: 'pageData' // 数据的来源类型, 可不写, 会传递给 beforeExport
    });
  };
</script>
