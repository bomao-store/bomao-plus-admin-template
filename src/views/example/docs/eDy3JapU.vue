<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="menuId"
      :columns="columns"
      :datasource="datasource"
      :print-config="printConfig"
      :tools="['reload', 'print', 'maximized']"
    />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { listMenus } from '@/api/system/menu';
  import { toTree } from 'ele-admin-plus';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center'
    },
    {
      label: '菜单名称',
      prop: 'title'
    },
    {
      label: '路由地址',
      prop: 'path'
    }
  ]);

  const datasource = async ({ where }) => {
    const data = await listMenus({ ...where });
    return toTree({
      data,
      idField: 'menuId',
      parentIdField: 'parentId'
    });
  };

  const printConfig = reactive({
    // 可以在打印前的钩子函数中处理数据
    beforePrint: (params) => {
      console.log(params);
      // 把 footerData 的数据复制到 bodyData 中
      params.footerData.forEach((fRow) => {
        params.bodyData.push(fRow);
      });
      // 然后清空 footerData 的数据
      params.footerData.splice(0, params.footerData.length);
      // 这样操作后表尾合计行就不会每页都显示了
      // 同理如果需要表头也别每页都显示把 headerData 的数据移到 bodyData 中
      params.headerData.forEach((fRow, index) => {
        params.bodyData.splice(index, 0, fRow);
      });
      params.headerData.splice(0, params.headerData.length);
    }
  });
</script>
