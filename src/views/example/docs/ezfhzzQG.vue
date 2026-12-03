<template>
  <div style="padding: 12px">
    <ele-data-table
      row-key="pieceId"
      :columns="columns"
      :data="data"
      :show-summary="true"
      :summary-method="getSummaries"
      class="demo-summary-table"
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
      const sumAmount =
        column.property === 'amount'
          ? data
              .map((item) => Number(item[column.property]))
              .reduce(
                (prev, curr) => (isNaN(Number(curr)) ? prev : prev + curr),
                0
              )
          : void 0;
      sums[index] = h('div', {}, [
        // 第一行
        h(
          'div',
          { class: 'demo-summary-table-item' },
          column.property === 'amount' ? sumAmount : index === 0 ? '合计' : ''
        ),
        // 第二行
        h('div', { class: 'demo-summary-table-item' }, '内容'),
        // 第三行
        h('div', { class: 'demo-summary-table-item' }, '内容')
      ]);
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

<style lang="scss" scoped>
  .demo-summary-table :deep(.el-table__footer .el-table__cell) {
    padding: 0;

    & > .cell {
      padding: 0;
    }

    .demo-summary-table-item {
      height: 40px;
      padding: 8px 12px;

      & + .demo-summary-table-item {
        border-top: 1px solid var(--el-border-color-light);
      }
    }
  }
</style>
