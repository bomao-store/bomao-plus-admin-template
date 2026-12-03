<template>
  <div style="padding: 12px">
    <department-select
      multiple
      clearable
      v-model="menuIds"
      placeholder="请选择菜单"
      popper-title="菜单选择"
      :list-api="listApi"
      :tree-props="{ props: { value: 'menuId', label: 'title' } }"
      :item-icon="AppstoreOutlined"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { toTree } from 'ele-admin-plus';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { AppstoreOutlined } from '@/components/icons';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const menuIds = ref();

  /** 树数据源 */
  const listApi = async () => {
    const data = await listMenus();
    return toTree({
      data,
      idField: 'menuId',
      parentIdField: 'parentId'
    });
  };
</script>
