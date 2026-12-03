<template>
  <div style="padding: 12px">
    <ele-dropdown-provider>
      <ele-popconfirm-provider>
        <!-- 如果祖先组件没有 ele-app 下拉菜单和气泡确认框无法生效 -->
        <!-- 可以在页面外层包裹 provider 组件就可以正常使用了 -->
        <div>
          <btn-items
            :items="[
              {
                title: '更多',
                dropdownItems: [
                  { title: '删除用户', icon: 'IconProDeleteOutlined' },
                  { title: '重置密码', icon: 'IconProLockOutlined' }
                ],
                dropdownProps: { trigger: 'click' }
              },
              {
                title: '气泡确认框',
                icon: 'IconProQuestionCircleOutlined',
                popconfirmProps: {
                  title: '温馨提示',
                  content: '删除后不可恢复, 确定要删除吗?',
                  width: 256,
                  onConfirm: () => handleConfirm()
                }
              }
            ]"
          />
        </div>
        <div style="margin-top: 12px">
          <btn-items
            :items="[
              {
                title: '气泡确认框2',
                icon: 'IconProQuestionCircleOutlined',
                popconfirmProps: { content: '确定要删除吗?', width: 200 }
              }
            ]"
          />
        </div>
      </ele-popconfirm-provider>
    </ele-dropdown-provider>
    <div style="margin-top: 36px">
      <btn-items
        :items="[
          {
            title: '更多2',
            dropdownItems: [
              { title: '删除用户2', icon: 'IconProDeleteOutlined' },
              { title: '重置密码2', icon: 'IconProLockOutlined' }
            ],
            dropdownProps: { trigger: 'click' }
          },
          {
            title: '气泡确认框3',
            icon: 'IconProQuestionCircleOutlined',
            popconfirmProps: {
              title: '温馨提示',
              content: '3删除后不可恢复, 确定要删除吗?',
              width: 256
            }
          }
        ]"
      />
    </div>
    <div style="margin-top: 12px">
      <btn-items
        :items="[
          {
            title: '气泡确认框4',
            icon: 'IconProQuestionCircleOutlined',
            popconfirmProps: { content: '4确定要删除吗?', width: 200 }
          }
        ]"
      />
    </div>
  </div>
</template>

<script setup>
  import BtnItems from '@/components/BtnItems/index.vue';

  const handleConfirm = () => {
    console.log('点击了气泡确认框的确认');
  };
</script>
