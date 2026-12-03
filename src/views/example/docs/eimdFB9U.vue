<template>
  <div style="padding: 12px">
    <!-- 搜索表单组件, 里面会在 onMounted 中触发 search 事件进行首次查询 -->
    <user-search @search="search" />
    <!-- 表格增加 :load-on-created="false" 属性关闭首次请求 -->
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :load-on-created="false"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import UserSearch from './eimdFB9U/user-search.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格列配置 */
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

  /** 表格数据源 */
  const datasource = ({ pages, where }) => {
    return pageUsers({ ...pages, ...where });
  };

  /** 表格实例 */
  const tableRef = ref(null);

  /** 搜索 */
  const search = (where) => {
    tableRef.value?.reload?.({ page: 1, where });
  };
</script>
