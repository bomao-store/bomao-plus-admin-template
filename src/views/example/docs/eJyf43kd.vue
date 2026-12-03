<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      @done="onDone"
    />
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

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

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const onDone = (result, parent) => {
    const { data, page, total, response } = result;
    // data 是当前页数据, page 是当前页码, total 是总数量
    // response 是数据源原始返回的数据(如果有 parseData 是处理后的)
    console.log({ data, page, total, response });
    console.log(parent); // 父级的数据, 树形表格懒加载子级的场景下才有
    // 需要注意 done 事件是数据源返回数据后立即触发, 此时表格还未渲染完成
    // 如果要做回显默认选中数据等一些操作, 应该写在 nextTick 中
    nextTick(() => {
      // 这里做回显选中或通过表格 ref 调用的实例方法都应该写在此处
    });
  };
</script>
