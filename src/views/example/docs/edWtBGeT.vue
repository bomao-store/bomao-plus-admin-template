<template>
  <div style="padding: 12px">
    <ele-data-table
      row-key="pieceId"
      :columns="columns"
      :data="data"
      :show-summary="true"
      :summary-method="getSummaries"
    />
    <el-button @click="changeData">更新数据</el-button>
  </div>
</template>

<script setup>
  import { ref, h } from 'vue';

  const columns = ref([
    { label: '案卷题名', prop: 'title' },
    { label: '件数', prop: 'amount' }
  ]);

  const data = ref([
    { pieceId: 1, title: '教学档案001', amount: 6 },
    { pieceId: 2, title: '教学档案002', amount: 9 }
  ]);

  /** 表格合计行, Element文档虽然写的返回 string[] 实际返回 VNode 也是支持的 */
  const getSummaries = ({ columns, data }) => {
    const sums = []; // ts 版定义 VNode[] 类型会报错可以直接定义 any
    columns.forEach((column, index) => {
      if (column.property === 'amount') {
        const sumAmount = data
          .map((item) => Number(item[column.property]))
          .reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + curr;
            } else {
              return prev;
            }
          }, 0);
        sums[index] = h(
          'span',
          {
            style: { color: sumAmount > 10 ? 'red' : 'green' }
          },
          String(sumAmount)
        );
      } else if (index === 0) {
        sums[index] = h(
          'span',
          {
            style: { fontWeight: 'bold', color: 'blue' }
          },
          '合计'
        );
      }
    });
    return sums;
  };

  const changeData = () => {
    data.value = [
      { pieceId: 3, title: '教学档案003', amount: 2 },
      { pieceId: 4, title: '教学档案004', amount: 6 }
    ];
  };
</script>
