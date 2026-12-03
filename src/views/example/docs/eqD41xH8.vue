<template>
  <div style="padding: 40px 0px 0px 200px">
    <ele-popconfirm
      :width="256"
      title="Are you sure to delete this task?"
      :icon-props="{ style: { marginRight: '12px' } }"
      :icon-style="{ transform: 'scale(1.2)' }"
    >
      <template #reference>
        <el-button>Delete</el-button>
      </template>
    </ele-popconfirm>
  </div>
</template>
