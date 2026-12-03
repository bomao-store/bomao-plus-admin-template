<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-table-select
        ref="selectRef"
        value-key="userId"
        label-key="nickname"
        v-model="selectedValue"
        :table-props="tableProps"
      />
    </div>
    <div style="margin-top: 20px">
      <el-button @click="reload">刷新数据</el-button>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const selectRef = ref(null);

  const selectedValue = ref();

  const reload = () => {
    selectRef.value?.tableRef.reload?.({ page: 1 });
  };

  // 表格配置
  const tableProps = reactive({
    datasource: ({ pages, orders }) => {
      return pageUsers({ ...orders, ...pages });
    },
    columns: [
      {
        prop: 'username',
        label: '用户账号',
        sortable: 'custom',
        showOverflowTooltip: true
      },
      {
        prop: 'nickname',
        label: '用户名',
        sortable: 'custom',
        showOverflowTooltip: true,
        slot: 'nickname'
      }
    ],
    highlightCurrentRow: true,
    toolbar: false,
    pagination: {
      pageSize: 6,
      layout: 'total, prev, pager, next, jumper'
    },
    footerStyle: { padding: '0px' },
    rowStyle: { cursor: 'pointer' }
  });
</script>
