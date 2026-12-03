<template>
  <div style="padding: 12px">
    <btn-items
      :items="[
        { title: '有查看权限才展示', permission: 'sys:user:list' },
        {
          title: '有添加和查看权限才展示',
          permission: ['sys:user:add', 'sys:user:list']
        },
        {
          title: '有添加或查看权限才展示',
          anyPermission: ['sys:user:add', 'sys:user:list']
        },
        { title: 'admin角色才展示', role: 'admin' },
        { title: 'admin并且user角色才展示', role: ['admin', 'user'] },
        { title: 'admin或user角色才展示', anyRole: ['admin', 'user'] },
        { title: '自定义显示条件', vIf: () => showDemoBtn },
        {
          title: '更多',
          dropdownItems: [
            { title: '操作一', permission: 'sys:user:list' },
            { title: '操作二', permission: 'sys:user:add' },
            { title: '操作三', role: ['admin', 'user'] },
            { title: '操作四', anyRole: ['admin', 'user'] },
            { title: '操作五', vIf: () => showDemoBtn }
          ],
          dropdownProps: { trigger: 'click' }
        },
        {
          title: '更多',
          dropdownItems: [
            { title: '操作一', permission: 'sys:user:list' },
            {
              title: '操作二',
              children: [
                // 如果子级权限全部不通过则整个父级都不会展示
                { title: '操作三', role: ['admin', 'user'] },
                { title: '操作四', permission: 'sys:user:add' }
              ]
            },
            { title: '操作五', vIf: () => showDemoBtn }
          ],
          dropdownProps: { trigger: 'click' }
        }
      ]"
    />
    <div style="margin-top: 32px">
      <el-button @click="showDemoBtn = !showDemoBtn"
        >切换自定义显示条件</el-button
      >
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import BtnItems from '@/components/BtnItems/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showDemoBtn = ref(true);
</script>
