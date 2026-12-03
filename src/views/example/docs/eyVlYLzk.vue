<template>
  <div style="padding: 20px 20px 0 20px">
    <!-- bodyStyle 属性是 EleTooltip 新增的, 注意是 Ele 而非 El -->
    <ele-tooltip
      content="EleAdminPlus EleAdminPlus EleAdminPlus"
      :body-style="{ maxWidth: '220px' }"
    >
      <el-button>EleTooltip</el-button>
    </ele-tooltip>

    <!-- 其它使用了 EleTooltip 的组件的使用示例, 如文本省略组件的 tooltip 属性 -->
    <ele-ellipsis
      :tooltip="{ bodyStyle: { maxWidth: '220px' } }"
      style="max-width: 500px"
    >
      文本省略组件 `ele-ellipsis` 支持单行和多行省略,
      当鼠标移入时会提示全部内容, 且支持使用 Tooltip 组件进行提示.
    </ele-ellipsis>

    <!-- EleProTable 使用虚拟滚动表格时(virtual: true)才是用的 EleTooltip 组件 -->
    <ele-pro-table
      :virtual="true"
      :height="168"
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
      :show-overflow-tooltip="{ bodyStyle: { maxWidth: '220px' } }"
    />
    <!-- 如果需要设置最大高度并超出滚动可这样写 -->
    <!-- :show-overflow-tooltip="{ bodyStyle: { maxWidth: '220px', maxHeight: '52px', overflow: 'auto' } }" -->
    <!-- 如果需要最大宽度为表格的宽度可这样写, 注意这里用 popperStyle -->
    <!-- :show-overflow-tooltip="{ popperStyle: { maxWidth: 'calc(100% - 10px)', position: 'absolute' } }" -->
    <ele-pro-table
      :virtual="true"
      :height="168"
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
      :show-overflow-tooltip="{
        bodyStyle: { maxWidth: '220px', maxHeight: '52px', overflow: 'auto' }
      }"
    />
    <ele-pro-table
      :virtual="true"
      :height="168"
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
      :show-overflow-tooltip="{
        popperStyle: { maxWidth: 'calc(100% - 10px)', position: 'absolute' },
        placement: 'top-start'
      }"
    />
  </div>
</template>

<script setup>
  //
</script>
