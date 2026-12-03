<template>
  <div style="padding: 12px">
    <ele-pro-table row-key="userId" :columns="columns" :datasource="datasource">
      <template #toolbar>
        <btn-items
          :items="[
            {
              title: '添加',
              icon: 'IconProPlusOutlined',
              onClick: () => handleEdit()
            },
            {
              title: '删除',
              icon: 'IconProDeleteOutlined',
              props: { type: 'danger' },
              onClick: () => handleRemove()
            }
          ]"
        />
      </template>
      <template #action="{ row }">
        <btn-items
          divider
          type="link"
          :items="[
            {
              title: '修改',
              icon: 'IconProEditOutlined',
              onClick: () => handleEdit(row)
            },
            {
              title: '删除',
              icon: 'IconProDeleteOutlined',
              props: { type: 'danger' },
              popconfirmProps: {
                width: 220,
                content: '确定要删除吗?',
                onConfirm: () => handleRemove(row)
              }
            },
            {
              title: '更多',
              dropdownItems: [
                {
                  title: '删除',
                  icon: 'IconProDeleteOutlined',
                  onClick: () => handleRemove(row),
                  permission: 'sys:user:remove'
                },
                {
                  title: '冻结',
                  danger: true,
                  icon: 'IconProStopOutlined',
                  onClick: () => handleDisable(row)
                },
                {
                  title: '文本',
                  icon: 'IconProUserOutlined',
                  vIf: () => row.username !== 'admin'
                }
              ],
              dropdownProps: { trigger: 'click' }
            }
          ]"
        />
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const columns = ref([
    { prop: 'username', label: '用户账号' },
    { prop: 'nickname', label: '用户名' },
    { columnKey: 'action', label: '操作', slot: 'action' }
  ]);

  const datasource = async () => {
    return [
      { userId: 1, username: 'admin', nickname: '管理员' },
      { userId: 2, username: 'user01', nickname: '用户一' },
      { userId: 3, username: 'user02', nickname: '用户二' }
    ];
  };

  const handleEdit = (row) => {
    if (!row) {
      console.log('点击了添加');
    } else {
      console.log('点击修改:', row);
    }
  };

  const handleRemove = (row) => {
    if (!row) {
      console.log('点击了批量删除');
    } else {
      console.log('点击删除:', row);
    }
  };

  const handleDisable = (row) => {
    console.log('点击了冻结:', row);
  };
</script>
