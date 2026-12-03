<template>
  <div style="padding: 136px 0px 0px 200px">
    <ele-popconfirm
      :width="256"
      placement="top-end"
      title="Delete the task"
      content="Are you sure to delete this task?"
      :offset="6"
    >
      <template #reference>
        <el-button>Delete</el-button>
      </template>
    </ele-popconfirm>
  </div>
</template>
