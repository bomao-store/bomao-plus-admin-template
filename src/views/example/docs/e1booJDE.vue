<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-table-select
        value-key="userId"
        label-key="nickname"
        v-model="selectedValue"
        :table-props="tableProps"
        :cache-data="cacheData"
      />
      <div style="margin-top: 20px">
        <el-button @click="setInitValue">回显数据</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格下拉选中值
  const selectedValue = ref();

  // 表格配置
  const tableProps = reactive({
    datasource: ({ pages, orders }) => {
      return pageUsers({ ...orders, ...pages });
    },
    columns: [
      {
        type: 'index',
        columnKey: 'index',
        width: 48,
        align: 'center',
        showOverflowTooltip: true,
        fixed: 'left'
      },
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

  // 回显时当前页不存在的数据
  const cacheData = ref();

  /* 回显数据 */
  const setInitValue = () => {
    cacheData.value = [{ userId: 40, nickname: '管理员' }];
    selectedValue.value = 40;
  };
</script>
