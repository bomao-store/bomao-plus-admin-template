<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="menuId"
      :columns="columns"
      :datasource="datasource"
      :pagination="false"
      :lazy="true"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      prop: 'title',
      label: '菜单名称'
    },
    {
      prop: 'path',
      label: '路由地址'
    }
  ]);

  const datasource = ({ where, parent }) => {
    // parent 就是父级的数据
    return listMenus({ ...where, parentId: parent?.menuId || 0 });
  };
</script>
