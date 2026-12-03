<template>
  <div style="padding: 12px">
    <btn-items
      :gap="12"
      :items="[
        {
          title: '添加',
          icon: 'IconProPlusOutlined',
          onClick: () => handleAdd()
        },
        {
          title: '修改',
          icon: 'IconProFormOutlined',
          props: { type: 'warning' },
          onClick: () => handleEdit()
        },
        {
          title: '更多',
          props: { type: 'default' },
          dropdownItems: [
            {
              title: '删除用户',
              icon: 'IconProDeleteOutlined',
              danger: true,
              onClick: () => handleRemove()
            },
            {
              title: '冻结用户',
              icon: 'IconProStopOutlined',
              onClick: () => handleDisable()
            },
            {
              title: '重置密码',
              icon: 'IconProLockOutlined',
              divided: true,
              onClick: () => handleReset()
            }
          ],
          dropdownProps: { trigger: 'click' }
        },
        {
          title: '气泡确认框',
          icon: 'IconProQuestionCircleOutlined',
          props: { type: 'default' },
          popconfirmProps: {
            title: '温馨提示',
            content: '删除后不可恢复, 确定要删除吗?',
            width: 256,
            onConfirm: () => handleConfirm()
          }
        },
        { title: '文字链接', type: 'link', onClick: () => handleClick() },
        {
          title: '文字链接',
          type: 'link',
          props: { type: 'danger' }
        },
        { title: '有添加权限才展示', permission: 'sys:user:add' },
        { title: '有查看权限才展示', permission: 'sys:user:list' }
      ]"
    />
  </div>
</template>

<script setup>
  import BtnItems from '@/components/BtnItems/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const handleAdd = () => {
    console.log('点击了添加');
  };

  const handleEdit = () => {
    console.log('点击了修改');
  };

  const handleRemove = () => {
    console.log('点击了删除');
  };

  const handleDisable = () => {
    console.log('点击了冻结');
  };

  const handleReset = () => {
    console.log('点击了重置');
  };

  const handleConfirm = () => {
    console.log('点击了气泡确认框的确认');
  };

  const handleClick = () => {
    console.log('点击了文字链接');
  };
</script>
