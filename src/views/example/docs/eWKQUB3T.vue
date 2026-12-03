<template>
  <div style="padding: 12px">
    <ele-alert show-icon type="success" title="Success Text">
      <template #action>
        <div
          style="
            --el-fill-color-light: rgba(0, 0, 0, 0.06);
            --el-fill-color: rgba(0, 0, 0, 0.15);
          "
        >
          <el-button text size="small">UNDO</el-button>
        </div>
      </template>
    </ele-alert>
    <ele-alert
      show-icon
      title="Info Text"
      description="Info Description Info Description Info Description Info Description"
      style="margin-top: 12px"
    >
      <template #action>
        <div
          style="
            display: flex;
            flex-direction: column;
            --el-fill-color-light: rgba(0, 0, 0, 0.06);
            --el-fill-color: rgba(0, 0, 0, 0.15);
          "
        >
          <el-button type="primary" size="small">Accept</el-button>
          <el-button text size="small" style="margin-top: 4px"
            >Decline</el-button
          >
        </div>
      </template>
    </ele-alert>
  </div>
</template>
