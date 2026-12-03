<!-- 可以运行下面两个示例对比调整和不调整的区别 -->
<template>
  <div style="padding: 20px 0px 0px 40px">
    <!-- 调整 -->
    <ele-dropdown
      :items="[
        { title: '个人中心', command: 'profile' },
        { title: '修改密码', command: 'password' },
        { title: '退出登录', command: 'logout' }
      ]"
      :popperOptions="{
        modifiers: [{ name: 'offset', options: { offset: [-10, 5] } }]
      }"
      placement="bottom-start"
    >
      <el-button style="padding: 0 6px">A</el-button>
    </ele-dropdown>
    <!-- 未调整 -->
    <ele-dropdown
      :items="[
        { title: '个人中心', command: 'profile' },
        { title: '修改密码', command: 'password' },
        { title: '退出登录', command: 'logout' }
      ]"
      placement="bottom-start"
    >
      <el-button style="padding: 0 6px; margin-left: 20px">B</el-button>
    </ele-dropdown>
  </div>
</template>
