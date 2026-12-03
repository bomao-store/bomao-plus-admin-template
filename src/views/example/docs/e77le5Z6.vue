<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
    <el-button @click="search">搜索</el-button>
    <el-button @click="exportData">导出</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { pageUsers, listUsers } from '@/api/system/user';
  import ExcelJS from 'exceljs';
  import { download } from '@/utils/common';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const tableRef = ref(null);

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username',
      sortable: 'custom'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: 'custom'
    },
    {
      prop: 'sexName',
      label: '性别',
      sortable: 'custom',
      columnKey: 'sex',
      filters: [
        { text: '男', value: '1' },
        { text: '女', value: '2' }
      ],
      filterMultiple: false
    }
  ]);

  const datasource = ({ pages, where, orders, filters }) => {
    return pageUsers({ ...where, ...orders, ...filters, ...pages });
  };

  const search = () => {
    tableRef.value?.reload?.({ where: { username: 'admin' } });
  };

  /* 例如导出排序、筛选、搜索后的不分页的全部的数据 */
  const exportData = () => {
    //const array = [['用户账号', '用户名']];
    const loading = EleMessage.loading('请求中..');
    tableRef.value?.fetch?.(({ where, orders, filters }) => {
      // 方法的参数与数据源的完全一致, 也含有分页相关的参数及其它的参数等
      // 请求查询全部接口
      listUsers({ ...where, ...orders, ...filters })
        .then((data) => {
          const workbook = new ExcelJS.Workbook();
          const sheet = workbook.addWorksheet('Sheet1');
          sheet.addRow(['用户账号', '用户名']);
          data.forEach((d) => {
            sheet.addRow([d.username, d.nickname]);
          });
          workbook.xlsx.writeBuffer().then((data) => {
            download(data, '用户数据.xlsx');
            loading.close();
          });
        })
        .catch((e) => {
          loading.close();
          EleMessage.error(e.message);
        });
    });
  };
</script>
