<template>
  <div style="padding: 16px 16px 0 16px">
    <el-row :gutter="16">
      <el-col
        v-for="(item, index) in taskList"
        :key="index"
        :md="8"
        :sm="24"
        :xs="24"
      >
        <ele-table :border="true" style="margin-bottom: 12px">
          <colgroup>
            <col width="40" />
            <col />
            <col width="80" />
          </colgroup>
          <thead>
            <tr>
              <th></th>
              <th>任务名称</th>
              <th style="text-align: center">状态</th>
            </tr>
          </thead>
          <vue-draggable
            tag="tbody"
            item-key="id"
            :animation="300"
            :modelValue="item"
            group="demoDragTable"
            handle=".demo-table-handle"
            :set-data="() => void 0"
            @update:modelValue="(value) => updateModelValue(value, index)"
          >
            <template #item="{ element }">
              <tr>
                <td style="text-align: center">
                  <ele-text
                    :icon="Rank"
                    class="demo-table-handle"
                    style="cursor: move"
                  />
                </td>
                <td>{{ element.taskName }}</td>
                <td style="text-align: center">
                  {{ ['未开始', '进行中', '已完成'][element.status] }}
                </td>
              </tr>
            </template>
            <template #footer v-if="!item.length">
              <tr style="background: none">
                <td colspan="3" style="text-align: center">暂无数据</td>
              </tr>
            </template>
          </vue-draggable>
        </ele-table>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { Rank } from '@element-plus/icons-vue';
  import VueDraggable from 'vuedraggable';

  // 表格数据, 一个二维数组
  const taskList = ref([]);

  /* 更新对应表格的数据 */
  const updateModelValue = (value, index) => {
    taskList.value[index] = value;
  };

  // 生成 18 条测试数据
  const list = [];
  for (let i = 0; i < 18; i++) {
    list.push({
      id: i,
      taskName: '测试任务' + (i + 1),
      status: Math.floor(Math.random() * (0 - 3) + 3)
    });
  }
  // 处理数据, 每 6 条数据一个表格
  const temp = [];
  for (let i = 0; i < list.length; i++) {
    const index = parseInt(String(i / 6));
    if (temp[index] == null) {
      temp[index] = [];
    }
    temp[index].push(list[i]);
  }
  taskList.value = temp;
</script>
