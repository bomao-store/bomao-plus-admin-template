<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :load-on-changed="false"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置, 使用 filterMethod 属性自定义筛选函数
  const columns = ref([
    {
      label: '用户账号',
      prop: 'username',
      columnKey: 'username'
    },
    {
      label: '性别',
      prop: 'sexName',
      columnKey: 'sex',
      filters: [
        { text: '男', value: '1' },
        { text: '女', value: '2' }
      ],
      filterMultiple: false,
      filterMethod: (value, row) => {
        return row.sex == value;
      }
    }
  ]);

  /* 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };
</script>
