<!-- 例如用于表格表头的筛选下拉数据 -->
<template>
  <div style="padding: 16px 16px 0 16px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { computed } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useDictData } from '@/utils/use-dict-data';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 性别字典数据
  const [sexDicts] = useDictData(['sex']);
  // 需要获取多个时这样写
  //const [sexDicts, orgTypes] = useDictData(['sex', 'organization_type']);

  // 表格列配置, 要使用 computed 而不是 ref
  const columns = computed(() => {
    return [
      {
        prop: 'username',
        label: '用户账号'
      },
      {
        columnKey: 'sex',
        prop: 'sex',
        label: '性别',
        filters: sexDicts.value.map((d) => {
          return { text: d.dictDataName, value: d.dictDataCode };
        }),
        filterMultiple: false,
        // 也可以用于字典翻译
        formatter: (row) =>
          sexDicts.value.find((d) => d.dictDataCode == row.sex)?.dictDataName
      }
    ];
  });

  // 表格数据源
  const datasource = ({ pages, filters }) => {
    return pageUsers({ ...filters, ...pages });
  };
</script>
