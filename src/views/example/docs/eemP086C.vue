<template>
  <div style="padding: 20px">
    <ele-pro-table
      row-key="id"
      :columns="[
        { label: '用户名', prop: 'name', width: 200 },
        { label: '性别', prop: 'sex' }
      ]"
      :datasource="[
        {
          id: 1,
          name: '0000000000000000000000000000000000000000000000000000001',
          sex: '男'
        },
        {
          id: 2,
          name: '0000000000000000000000000000000000000000000000000000002',
          sex: '女'
        },
        {
          id: 3,
          name: '0000000000000000000000000000000000000000000000000000003',
          sex: '男'
        }
      ]"
      :show-overflow-tooltip="{ popperClass: 'user-table-tooltip' }"
    />
    <ele-pro-table
      row-key="id"
      :columns="[
        { label: '用户名', prop: 'name', width: 200 },
        { label: '性别', prop: 'sex' }
      ]"
      :datasource="[
        {
          id: 1,
          name: '0000000000000000000000000000000000000000000000000000001',
          sex: '男'
        },
        {
          id: 2,
          name: '0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002',
          sex: '女'
        },
        {
          id: 3,
          name: '0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003',
          sex: '男'
        }
      ]"
      :show-overflow-tooltip="{ popperClass: 'user-table-tooltip2' }"
    />
  </div>
</template>

<!-- 要加全局样式不能有 scoped -->
<style>
  .user-table-tooltip {
    max-width: 220px;
    /* 如果需要最大宽度为表格的宽度可这样写 */
    /*max-width: 100%;
        box-sizing: border-box;
        position: absolute !important;*/
  }

  .user-table-tooltip2 {
    max-width: calc(100% - 10px);
    box-sizing: border-box;
    position: absolute !important;
  }
</style>
