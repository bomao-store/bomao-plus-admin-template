<template>
  <div style="padding: 12px">
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <sticky-table
      :table-style="{ minWidth: '580px', tableLayout: 'fixed' }"
      style="max-width: 510px"
    >
      <template #colgroup>
        <col width="60px" />
        <col />
        <col width="100px" />
        <col width="180px" />
      </template>
      <template #thead>
        <tr>
          <th style="text-align: center; position: sticky; left: 0; z-index: 98"
            >序号</th
          >
          <th>项目名称</th>
          <th>状态</th>
          <th style="position: sticky; right: 0; z-index: 98">进度</th>
        </tr>
      </template>
      <template #tbody>
        <tr v-for="(row, index) in data" :key="row.id">
          <td
            style="text-align: center; position: sticky; left: 0; z-index: 98"
            >{{ index + 1 }}</td
          >
          <td>{{ row.projectName }}</td>
          <td>{{ row.status }}</td>
          <td style="position: sticky; right: 0; z-index: 98">{{
            row.progress
          }}</td>
        </tr>
      </template>
    </sticky-table>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
    <div>其它内容</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  // 引入刚才封装的表格
  import StickyTable from './eDW39M8f/sticky-table.vue';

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
