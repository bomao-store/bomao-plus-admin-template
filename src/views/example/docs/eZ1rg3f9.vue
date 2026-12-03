<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-table-select
        multiple
        clearable
        placeholder="请选择"
        value-key="userId"
        label-key="nickname"
        v-model="selectedValue"
        :table-props="tableProps"
        :popper-width="580"
        :max-tag-text-length="3"
        :max-tag-count="5"
      >
        <!-- 角色列 -->
        <template #roles="{ row }">
          <el-tag
            v-for="item in row.roles"
            :key="item.roleId"
            size="small"
            :disable-transitions="true"
          >
            {{ item.roleName }}
          </el-tag>
        </template>
      </ele-table-select>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { listUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  // 表格下拉选中值
  const selectedValue = ref([]);

  // 表格配置
  const tableProps = reactive({
    datasource: [],
    columns: [
      {
        type: 'selection',
        columnKey: 'selection',
        width: 48,
        align: 'center',
        fixed: 'left',
        reserveSelection: true
      },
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
        showOverflowTooltip: true,
        slot: 'nickname'
      },
      {
        columnKey: 'roles',
        label: '角色',
        showOverflowTooltip: true,
        slot: 'roles'
      }
    ],
    toolbar: false,
    pagination: {
      pageSize: 6,
      layout: 'total, prev, pager, next, jumper'
    },
    footerStyle: { padding: '0px' },
    rowClickChecked: true
  });

  /* 查询表格数据 */
  listUsers().then((data) => {
    tableProps.datasource = data;
  });
</script>
