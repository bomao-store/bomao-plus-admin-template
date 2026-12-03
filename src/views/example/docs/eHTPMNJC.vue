<!-- 要注意是通过 `items` 属性配置导航数据而不再是用默认插槽写 ElBreadcrumbItem 组件 -->
<template>
  <div style="padding: 12px">
    <ele-breadcrumb
      :items="[
        { title: '首页', to: '/' },
        { title: '系统管理' },
        { title: '用户管理' }
      ]"
    />
  </div>
</template>
