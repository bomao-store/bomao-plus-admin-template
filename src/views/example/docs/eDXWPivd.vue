<template>
  <div style="padding: 136px 0px 0px 168px">
    <ele-popconfirm
      :width="200"
      placement="top-end"
      title="温馨提示"
      content="确定要删除此用户吗?"
      :popper-options="{
        modifiers: [{ name: 'offset', options: { offset: [20, 6] } }]
      }"
    >
      <template #reference>
        <el-link type="danger" underline="never">删除</el-link>
      </template>
    </ele-popconfirm>
    <ele-popconfirm
      :width="200"
      placement="top-end"
      title="未调整的"
      content="确定要删除此用户吗?"
    >
      <template #reference>
        <el-link type="primary" underline="never" style="margin-left: 20px"
          >修改</el-link
        >
      </template>
    </ele-popconfirm>
  </div>
</template>
