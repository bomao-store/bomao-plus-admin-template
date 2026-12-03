<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-table-select
        ref="selectRef"
        value-key="userId"
        label-key="nickname"
        v-model="selectedValue"
        :table-props="tableProps"
        :popper-width="580"
      >
        <template #topExtra>
          <div style="margin-bottom: 12px; max-width: 160px">
            <!-- ElSelect 组件要加 :teleported="false" -->
            <el-select
              v-model="sex"
              :teleported="false"
              class="ele-fluid"
              @change="reload"
            >
              <el-option label="男" value="1" />
              <el-option label="女" value="2" />
            </el-select>
          </div>
        </template>
      </ele-table-select>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const selectedValue = ref();

  const tableProps = reactive({
    datasource: ({ pages, orders, where }) => {
      return pageUsers({ ...orders, ...pages, ...where });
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
        showOverflowTooltip: true
      },
      {
        prop: 'sexName',
        label: '性别',
        sortable: 'custom',
        showOverflowTooltip: true
      }
    ],
    highlightCurrentRow: true,
    toolbar: false,
    pagination: {
      pageSize: 6,
      pageSizes: [6, 12, 24],
      layout: 'total, prev, pager, next, sizes',
      // 表格分页组件的每页数量选择也需要加 teleported 解决
      teleported: false
      // 需要注意 EleProTable 分页组件使用的是 ElePagination 组件 teleported 属性为 v1.1.6 新增
    },
    footerStyle: { padding: '0px' },
    rowStyle: { cursor: 'pointer' }
  });

  const sex = ref();

  const selectRef = ref(null);

  const reload = () => {
    selectRef.value?.tableRef.reload?.({
      page: 1,
      where: { sex: sex.value }
    });
  };
</script>
