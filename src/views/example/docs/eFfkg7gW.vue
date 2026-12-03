<template>
  <div style="padding: 12px">
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <ele-table style="table-layout: fixed">
      <colgroup>
        <col width="60px" />
        <col />
        <col width="100px" />
        <col width="180px" />
      </colgroup>
      <thead style="position: sticky; top: 0; z-index: 99">
        <tr>
          <th>序号</th>
          <th>项目名称</th>
          <th>状态</th>
          <th>进度</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in data" :key="row.id">
          <td style="text-align: center">{{ index + 1 }}</td>
          <td>{{ row.projectName }}</td>
          <td>{{ row.status }}</td>
          <td>{{ row.progress }}</td>
        </tr>
      </tbody>
    </ele-table>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    {
      id: '1',
      projectName: '项目000000001',
      status: '进行中',
      progress: '30%'
    },
    {
      id: '2',
      projectName: '项目000000002',
      status: '已延期',
      progress: '10%'
    },
    {
      id: '3',
      projectName: '项目000000003',
      status: '未开始',
      progress: '60%'
    }
  ]);
</script>
<!--
不能同时设置固定列是因为设置固定列的情况是表格宽度超出屏幕, 然后给表格上层的 div 加 overflow: auto ,
这样表头的 sticky 就也是相对于这个 div 了, 没法相对于 body 的滚动实现吸顶效果了, 
因为 sticky 是相对于最近的一个 overflow 为可滚动的父元素
-->
