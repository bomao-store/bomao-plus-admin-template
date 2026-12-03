<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :tools="['reload', 'export', 'maximized']"
      :show-summary="true"
      :summary-method="getSummaries"
      :export-config="{ beforeExport: myBeforeExport }"
    />
  </div>
</template>

<script setup>
  import { ref, h } from 'vue';
  import { pageUsers } from '@/api/system/user';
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

  const datasource = async ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const getSummaries = ({ columns /*, data */ }) => {
    const sums = [];
    columns.forEach((column, index) => {
      if (column.property === 'nickname') {
        const sumValue = String(20);
        const node1 = h('span', { style: { color: 'red' } }, sumValue);
        // 给 VNode 增加一个隐藏属性设置导出时的文本
        node1.__export_text = sumValue;
        sums[index] = node1;
      } else if (index === 1) {
        const node2 = h('span', { style: { background: 'yellow' } }, '合计');
        // 每个 VNode 都是如此
        node2.__export_text = '合计';
        sums[index] = node2;
      }
    });
    return sums;
  };

  const myBeforeExport = (params) => {
    // 上面是 summaryMethod 中返回的 VNode 所以这里处理的是 footerData 数据
    params.footerData.forEach((r) => {
      r.forEach((c) => {
        // 判断是 VNode 就使用隐藏的属性
        if (typeof c.text === 'object' && c.text.__export_text != null) {
          c.text = c.text.__export_text;
        }
      });
    });
    // 同理列 formatter 中返回的 VNode 需要对 bodyData 数据进行处理
    // 同理列 renderHeader 中返回的 VNode 需要对 headerData 数据进行处理
  };
</script>
