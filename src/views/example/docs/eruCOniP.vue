<template>
  <div style="padding: 20px 0px 0px 40px">
    <ele-dropdown :items="items" component-type="pro" @command="handleCommand">
      <el-button class="ele-btn-icon">
        <span>Hover me</span>
        <el-icon style="margin: 0 -4px 0 4px">
          <ArrowDown />
        </el-icon>
      </el-button>
    </ele-dropdown>
    <!-- 注意多级菜单时不支持属性 `maxHeight` 设置最大高度显示滚动条 -->
  </div>
</template>

<script setup>
  import { ref, markRaw } from 'vue';
  import {
    ArrowDown,
    DesktopOutlined,
    SettingOutlined,
    UserOutlined,
    IdcardOutlined,
    ControlOutlined,
    TableOutlined,
    ApplicationOutlined,
    AppstoreOutlined,
    LinkOutlined,
    MessageOutlined
  } from '@/components/icons';

  const items = ref([
    { title: '工作台', command: 'workplace', icon: markRaw(DesktopOutlined) },
    { title: '个人中心', command: 'profile', icon: markRaw(UserOutlined) },
    {
      title: '系统管理',
      command: 'system',
      icon: markRaw(SettingOutlined),
      children: [
        {
          title: '用户管理',
          command: 'system/user',
          icon: markRaw(UserOutlined)
        },
        {
          title: '角色管理',
          command: 'system/role',
          icon: markRaw(IdcardOutlined)
        },
        {
          title: '权限管理',
          command: 'system/menu',
          icon: markRaw(ControlOutlined)
        }
      ]
    },
    {
      title: '列表页面',
      command: 'list',
      icon: markRaw(TableOutlined),
      children: [
        {
          title: '基础列表',
          command: 'list/basic',
          icon: markRaw(TableOutlined)
        },
        {
          title: '复杂列表',
          command: 'list/basic',
          icon: markRaw(ApplicationOutlined)
        },
        {
          title: '卡片列表',
          command: 'list/card',
          icon: markRaw(AppstoreOutlined),
          children: [
            {
              title: '项目列表',
              command: 'list/card/project',
              icon: markRaw(LinkOutlined)
            },
            {
              title: '应用列表',
              command: 'list/card/application',
              icon: markRaw(LinkOutlined)
            },
            {
              title: '文章列表',
              command: 'list/card/article',
              icon: markRaw(LinkOutlined)
            }
          ]
        }
      ],
      divided: true
    },
    {
      title: '消息中心',
      command: 'message',
      icon: markRaw(MessageOutlined)
    }
  ]);

  const handleCommand = (command) => {
    console.log(command);
  };
</script>
