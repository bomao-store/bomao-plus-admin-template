<template>
  <div style="padding: 12px">
    <div>选中了 {{ selections.length }} 条数据</div>
    <el-button @click="clearSelection">清空选择</el-button>
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      v-model:selections="selections"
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
      type: 'selection',
      columnKey: 'selection',
      width: 48,
      align: 'center'
    },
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
  const selections = ref([]);

  // 表格数据源
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /* 表格数据请求完成事件 */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onDone = ({ data }) => {
    // 回显 id 为 45、47、48 的数据的复选框
    // 要注意 done 事件是数据源返回数据后立即触发, 所以需要写在 nextTick 中
    nextTick(() => {
      const ids = [45, 47, 48];
      tableRef.value?.setSelectedRowKeys?.(ids);
      // v1.1.6 之后可以直接为 selections 赋值进行选中
      //selections.value = data.filter((d) => [45, 47, 48].includes(d.userId));
    });
  };

  /* 清空选择 */
  const clearSelection = () => {
    tableRef.value?.clearSelection?.();
    // v1.1.6 之后可以直接
    //selections.value = [];
  };
</script>
