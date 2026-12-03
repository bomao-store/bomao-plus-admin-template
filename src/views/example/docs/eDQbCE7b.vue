<template>
  <div style="padding: 12px">
    <!-- 高级表格, 建议设置 `rowKey` 属性为数据中的主键等唯一字段以优化 vue 渲染 -->
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 表格列, 列是通过 js 配置而不再是写 el-table-column 组件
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

  // 表格数据源, 数据源可以直接为数组或一个 function 返回一个 Promise
  const datasource = ({ pages }) => {
    console.log({ pages });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          // 当前页数据
          list: [
            { userId: 1, username: 'admin', nickname: '管理员' },
            { userId: 2, username: 'user01', nickname: '用户一' }
          ],
          // 总数量
          count: 2
        });
      }, 100);
    });
  };
</script>
