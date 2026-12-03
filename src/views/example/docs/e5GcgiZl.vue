<template>
  <div style="padding: 16px">
    <ele-table size="large" style="table-layout: fixed">
      <colgroup>
        <col width="38" />
        <col width="78" />
        <col />
        <col width="80" />
      </colgroup>
      <thead>
        <tr>
          <th></th>
          <th style="text-align: center">优先级</th>
          <th>任务名称</th>
          <th style="text-align: center">状态</th>
        </tr>
      </thead>
      <vue-draggable
        tag="tbody"
        item-key="id"
        v-model="taskList"
        handle=".sort-handle"
        :animation="300"
        :set-data="() => void 0"
      >
        <template #item="{ element }">
          <tr>
            <td style="text-align: center">
              <ele-text :icon="Rank" class="sort-handle" style="cursor: move" />
            </td>
            <td>{{ element.priority }}</td>
            <td>{{ element.taskName }}</td>
            <td style="text-align: center">
              {{ ['未开始', '进行中', '已完成'][element.status] }}
            </td>
          </tr>
        </template>
      </vue-draggable>
    </ele-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import VueDraggable from 'vuedraggable';
  import { Rank } from '@element-plus/icons-vue';

  const taskList = ref([
    { id: 1, priority: 1, taskName: '解决项目一的bug', status: 0 },
    { id: 2, priority: 2, taskName: '解决项目二的bug', status: 0 },
    { id: 3, priority: 2, taskName: '解决项目三的bug', status: 1 }
  ]);
</script>
