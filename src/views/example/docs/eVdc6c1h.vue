<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-table-select
        value-key="userId"
        label-key="nickname"
        v-model="selectedValue"
        :table-props="tableProps"
        @select="onSelect"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格下拉选中值
  const selectedValue = ref();

  // 表格配置
  const tableProps = reactive({
    datasource: ({ pages, orders }) => {
      return pageUsers({ ...orders, ...pages });
    },
    columns: [
      {
        type: 'index',
        columnKey: 'index',
        width: 48,
        align: 'center',
        showOverflowTooltip: true,
        fixed: 'left'
      },
      {
        prop: 'username',
        label: '用户账号',
        sortable: 'custom',
        showOverflowTooltip: true
      },
      {
        prop: 'nickname',
        label: '用户名',
        sortable: 'custom',
        showOverflowTooltip: true,
        slot: 'nickname'
      }
    ],
    highlightCurrentRow: true,
    toolbar: false,
    pagination: {
      pageSize: 6,
      layout: 'total, prev, pager, next, jumper'
    },
    footerStyle: { padding: '0px' },
    rowStyle: { cursor: 'pointer' },
    // 如果需要监听 EleProTable 的事件可以这样写
    onDone: (res) => {
      console.log('res:', res);
    }
    // 平常用的 @xxx 监听事件是单文件组件的语法糖, 编译后都是 onXxx 格式, 可查看 Vue 渲染函数章节
  });

  /* 选中事件 */
  const onSelect = (item) => {
    console.log('item:', item);
    // 如果是多选这里返回的是数组
    // items
    //console.log('items:', items);
  };
</script>
