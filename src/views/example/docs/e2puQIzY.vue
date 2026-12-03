<template>
  <div style="padding: 12px">
    <ele-alert show-icon type="success" title="Success Text" />
    <ele-alert show-icon title="Info Text" style="margin-top: 12px" />
    <ele-alert
      show-icon
      type="warning"
      title="Warning Text"
      style="margin-top: 12px"
    />
    <ele-alert
      show-icon
      type="error"
      title="Error Text"
      style="margin-top: 12px"
    />
    <!-- 带有文字描述 -->
    <ele-alert
      show-icon
      type="success"
      title="Success Text"
      description="Success Description Success Description Success Description"
      style="margin-top: 12px"
    />
    <ele-alert
      show-icon
      title="Info Text"
      description="Info Description Info Description Info Description Info Description"
      style="margin-top: 12px"
    />
    <ele-alert
      show-icon
      type="warning"
      title="Warning Text"
      description="Warning Description Warning Description Warning Description Warning Description"
      style="margin-top: 12px"
    />
    <ele-alert
      show-icon
      type="error"
      title="Error Text"
      description="Error Description Error Description Error Description Error Description"
      style="margin-top: 12px"
    />
  </div>
</template>
