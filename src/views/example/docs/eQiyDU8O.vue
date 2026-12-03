<template>
  <div style="padding: 12px">
    <div style="overflow: auto; max-width: 510px">
      <ele-table style="min-width: 580px; table-layout: fixed">
        <colgroup>
          <col width="60px" />
          <col />
          <col width="100px" />
          <col width="180px" />
        </colgroup>
        <thead>
          <tr>
            <th style="position: sticky; left: 0; z-index: 98">序号</th>
            <th>项目名称</th>
            <th>状态</th>
            <th style="position: sticky; right: 0; z-index: 98">进度</th>
          </tr>
        </thead>
        <tbody>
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
        </tbody>
      </ele-table>
    </div>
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
