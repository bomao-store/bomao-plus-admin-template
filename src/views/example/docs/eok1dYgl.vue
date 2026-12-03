<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格列配置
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

  /* 表格数据源, 需要返回一个 Promise */
  const datasource = ({ pages, where, orders, filters, page, limit }) => {
    console.log({ pages, where, orders, filters, page, limit });
    // pages 是分页参数(包含当前页码 page 和每页数量 limit 两个字段), where 是搜索参数
    // orders 是排序参数(包含排序字段 sort 和排序方式 order 两个字段), filters 是筛选参数
    return pageUsers({ ...where, ...orders, ...filters, ...pages });
    // pages 是 v1.1.9 新增, 之前版本是直接使用 page limit 两个参数
    //return pageUsers({ ...where, ...orders, ...filters, page, limit });
    /*
        // 如果想改参数名也很简单(pages 和 orders 下的字段名还可通过 request 属性配置, 且支持全局配置)
        return pageUsers({
            ...where,
            orderField: orders.order,  // 例如排序字段参数名修改为 orderField
            orderType: orders.sort,  // 例如排序方式字段名修改为 orderType
            pageNum: pages.page,  // 例如页码的参数名修改为 pageNum
            pageSize: pages.limit,  // 例如每页数量的参数名修改为 pageSize
            xxx: xxx.value,  // 也可以再添加其它的请求参数, 例如从 const xxx = ref() 中取
            xxxId: props.xxxId  // 例如从 props 中取
        });
        // orders 中的 sort 值是当前排序列的 prop , order 值是排序方式(升序 asc 降序 desc)(值可通过 request 配置)
        */
  };
  // 数据源返回的数据要包含 list 和 count 两个字段, 字段名称可以通过 response 属性配置(支持全局配置)
  // list 是当前页的数据, count 是总数量, 当关闭分页时也可以直接返回一个数组为表格的全部数据

  /* 如果想在数据源里面获取到接口返回的数据, 可以使用 async 和 await */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const datasource2 = async ({ pages, where, orders, filters }) => {
    const result = await pageUsers({
      ...where,
      ...orders,
      ...filters,
      ...pages
    });
    console.log('result:', result);
    return result;
  };
</script>
