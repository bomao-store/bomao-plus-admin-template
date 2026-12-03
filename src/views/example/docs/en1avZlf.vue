<!-- 要注意是通过 `items` 属性配置下拉菜单数据而不再是用默认插槽写 ElDropdownItem 组件 -->
<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown
      :items="[
        { title: '个人中心', command: 'profile', icon: User },
        { title: '修改密码', command: 'password', icon: Key },
        {
          title: '退出登录',
          command: 'logout',
          icon: SwitchButton,
          divided: true
        }
      ]"
      @command="onMenuClick"
    >
      <el-button>
        <span>Admin</span>
        <el-icon style="margin-left: 4px">
          <arrow-down />
        </el-icon>
      </el-button>
    </ele-dropdown>
  </div>
</template>

<script setup>
  import { ArrowDown, User, Key, SwitchButton } from '@element-plus/icons-vue';

  const onMenuClick = (command) => {
    console.log(command);
  };
</script>
