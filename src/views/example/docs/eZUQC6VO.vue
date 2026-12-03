<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :print-config="printConfig"
      :tools="['reload', 'print', 'maximized']"
    />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers, listUsers } from '@/api/system/user';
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
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const datasource = ({ pages, where, orders }) => {
    return pageUsers({ ...pages, ...where, ...orders });
  };

  const printConfig = reactive({
    // 打印全部时的全部数据源, Function 类型, 要返回数组格式的数据
    datasource: ({ where, orders }) => {
      return listUsers({ ...where, ...orders });
      // 要注意这里的数据源要直接返回数组, 不要返回对象(不需要包含 count list)
      // datasource 只会在 "打印全部数据" 时才会调用, 当前页和选中数据都不会调用这个
      // 如果返回的数据是 null 会直接关闭弹窗
      // 如果进入到 reject 会关闭确定按钮的 loading 但不会关闭弹窗
      // 所以如果需要在 datasource 中做自定义打印(不想再往后走进入到 beforePrint),
      // 就返回 null 或者让 Promise 进入 reject
    },
    // 例如设置打印数据的选择框默认选中“全部数据”
    dataType: 'data',
    // 例如设置打印弹窗的更多属性
    modalProps: { title: '用户数据打印', width: '800px' },
    // 例如设置打印表格的更多属性
    tableProps: { stripe: true, style: { background: 'red' } },
    // 例如设置打印组件的更多属性
    printerProps: { direction: 'landscape' },
    // 例如设置打印前的钩子函数
    beforePrint: (params) => {
      console.log(params); // 这里参数会包含很多方便做自定义打印的操作
      // 如果返回 false 会阻止默认的打印行为, 可以用 params 参数完全自己实现打印
      //return false;
    }
  });
</script>
