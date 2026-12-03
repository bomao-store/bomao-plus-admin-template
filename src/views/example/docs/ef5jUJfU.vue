<template>
  <div style="padding: 12px">
    <el-button @click="reload">刷新表格</el-button>
    <!-- rowKey 重新用一个字段(名字可随便取), 之前是 menuId -->
    <ele-pro-table
      ref="tableRef"
      row-key="menuKey"
      :columns="columns"
      :datasource="datasource"
      :pagination="false"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { toTree } from 'ele-admin-plus';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const tableRef = ref(null);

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

  const datasource = async ({ where }) => {
    const data = await listMenus({ ...where });
    const now = Date.now(); // 准备一个唯一值, 这里用时间戳, 也可以用 uuid
    return toTree({
      data: data.map((d) => {
        // menuKey 的值用 menuId 拼接一个唯一值以使 ElTable 能更新数据
        return { ...d, menuKey: d.menuId + '-' + now };
      }),
      idField: 'menuId',
      parentIdField: 'parentId'
    });
    // 这里接口返回的数据是 parentId 形式的就可以直接用数组的 map 方法处理
    // 如果你的接口返回的数据是 children 形式的可以使用 EleAdminPlus 提供的 mapTree 方法处理
  };

  const reload = () => {
    // 按上面操作后每次调用表格的刷新就能保证子级数据也会更新了
    tableRef.value?.reload?.();
  };
</script>
