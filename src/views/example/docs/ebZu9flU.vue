<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :load-on-changed="false"
    />
  </div>
</template>

<script setup>
  import { ref /* , unref */ } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格列配置, 还可以使用 sortMethod 属性自定义排序函数 */
  const columns = ref([
    {
      label: '用户账号',
      prop: 'username',
      sortable: true,
      columnKey: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname',
      sortable: true,
      columnKey: 'nickname',
      sortMethod: (a, b) => {
        return a.nickname == b.nickname ? 0 : a.nickname < b.nickname ? -1 : 1;
        // 如果属性是数字类型可以简单点直接相减
        //return a.nickname - b.nickname;
        /*
                // 如果需要对某一行数据排序时固定在首行, 可以这样操作
                const sortOrder = unref(unref(tableRef.value?.getTableRef?.()?.tableRef)?.store?.states?.sortOrder);
                const num = sortOrder === 'descending' ? 1 : -1;
                //const num = sortOrder === 'descending' ? -1 : 1; // 如果需要固定在尾行值取相反的即可
                if (a.nickname == '用户三') { // 判断是否是需要固定的行
                    return num;
                }
                if (b.nickname == '用户三') { // 判断是否是需要固定的行
                    return -num;
                }
                return a.nickname == b.nickname ? 0 : a.nickname < b.nickname ? -1 : 1;
                */
      }
    }
  ]);

  /** 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /** 表格实例 */
  const tableRef = ref(null);
</script>
