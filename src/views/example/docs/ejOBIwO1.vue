<template>
  <div style="padding: 12px">
    <div>选中的用户: {{ current?.nickname }}</div>
    <el-button @click="clearSelection">清空选择</el-button>
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      v-model:current="current"
      highlight-current-row
      @done="onDone"
    />
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格 ref
  const tableRef = ref(null);

  // 表格列配置
  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  // 表格选中数据
  const current = ref(null);

  // 表格数据源
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /* 表格数据请求完成事件 */
  const onDone = ({ data }) => {
    // 选中 id 为 45 的数据
    // 要注意 done 事件是数据源返回数据后立即触发, 所以需要写在 nextTick 中
    nextTick(() => {
      tableRef.value?.setCurrentRow?.(data.find((d) => d.userId === 45));
      // v1.1.6 之后可以直接为 current 赋值进行选中
      //current.value = data.find(d => d.userId === 45);
    });
  };

  /* 清空选择 */
  const clearSelection = () => {
    tableRef.value?.setCurrentRow?.();
    // v1.1.6 之后可以直接
    //current.value = null;
  };
</script>
