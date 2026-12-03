<template>
  <div style="padding: 12px">
    <ele-data-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :data="data"
    >
      <template #handle>
        <ele-text
          :icon="HolderOutlined"
          type="placeholder"
          class="sort-handle"
        />
      </template>
      <template #status="{ row }">
        <ele-dot v-if="row.status === 0" text="正常" size="8px" />
        <ele-dot
          v-else-if="row.status === 1"
          text="冻结"
          type="danger"
          :ripple="false"
          size="8px"
        />
      </template>
    </ele-data-table>
    <el-button @click="handleClick" style="margin-top: 16px"
      >获取数据</el-button
    >
  </div>
</template>

<script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue';
  import { HolderOutlined } from '@/components/icons';
  import SortableJs from 'sortablejs';

  const columns = ref([
    {
      columnKey: 'handle',
      width: 58,
      align: 'center',
      slot: 'handle'
    },
    {
      prop: 'username',
      label: '用户账号',
      minWidth: 110
    },
    {
      prop: 'nickname',
      label: '用户名',
      minWidth: 110
    },
    {
      columnKey: 'sex',
      prop: 'sexName',
      label: '性别',
      width: 110,
      align: 'center'
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: 180,
      align: 'center'
    },
    {
      prop: 'status',
      label: '状态',
      width: 130,
      align: 'center',
      slot: 'status'
    }
  ]);

  const data = ref([
    {
      userId: 41,
      username: 'user01',
      nickname: '用户一',
      status: 0,
      createTime: '2020-09-15 17:49:37',
      sexName: '女'
    },
    {
      userId: 42,
      username: 'user02',
      nickname: '用户二',
      status: 0,
      createTime: '2020-09-15 17:50:20',
      sexName: '男'
    },
    {
      userId: 43,
      username: 'user03',
      nickname: '用户三',
      status: 0,
      createTime: '2020-09-15 17:50:51',
      sexName: '女'
    },
    {
      userId: 44,
      username: 'user04',
      nickname: '用户四',
      status: 0,
      createTime: '2020-09-15 17:51:50',
      sexName: '男'
    },
    {
      userId: 45,
      username: 'user05',
      nickname: '用户五',
      status: 0,
      createTime: '2020-09-15 17:52:22',
      sexName: '女'
    }
  ]);

  /** 表格实例 */
  const tableRef = ref(null);

  /** 排序实例 */
  let sortableIns = null;

  onMounted(() => {
    // 支持拖拽排序
    const tableEl = tableRef.value?.$el;
    if (!tableEl) {
      return;
    }
    const tbodyEl = tableEl.querySelector(
      '.el-table__inner-wrapper > .el-table__body-wrapper .el-table__body > tbody'
    );
    sortableIns = new SortableJs(tbodyEl, {
      animation: 300,
      draggable: '.el-table__row',
      handle: '.sort-handle',
      onUpdate: ({ oldDraggableIndex, newDraggableIndex }) => {
        if (
          typeof oldDraggableIndex === 'number' &&
          typeof newDraggableIndex === 'number'
        ) {
          const temp = [...data.value];
          temp.splice(
            newDraggableIndex,
            0,
            temp.splice(oldDraggableIndex, 1)[0]
          );
          data.value = temp;
          Array.from(
            tbodyEl.querySelectorAll('.el-table__row.hover-row')
          ).forEach((el) => {
            el.classList.remove('hover-row');
          });
        }
      },
      onChange: () => {
        Array.from(
          tbodyEl.querySelectorAll('.el-table__row.hover-row')
        ).forEach((el) => {
          el.classList.remove('hover-row');
        });
      },
      setData: () => {}
    });
  });

  onBeforeUnmount(() => {
    if (sortableIns) {
      sortableIns.destroy();
      sortableIns = null;
    }
  });

  const handleClick = () => {
    console.log(data.value);
  };
</script>
