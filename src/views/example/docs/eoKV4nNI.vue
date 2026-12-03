<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :highlight-current-row="true"
    >
      <template #action="{ row }">
        <el-link type="primary" underline="never">修改</el-link>
        <el-divider direction="vertical" />
        <el-link
          type="primary"
          underline="never"
          @mouseenter="(e) => openMoreDropdown(e.currentTarget, row)"
        >
          <span>更多</span>
          <el-icon :size="12" style="vertical-align: -1px; margin-left: 2px">
            <ArrowDown />
          </el-icon>
        </el-link>
      </template>
    </ele-pro-table>
    <ele-dropdown
      ref="moreDropdownRef"
      trigger="hover"
      :triggerKeys="[]"
      :persistent="false"
      componentType="pro"
      :virtualTriggering="true"
      :virtualRef="moreDropdownVirtualRef"
      :disabled="!moreDropdownItems.length"
      :items="moreDropdownItems"
      @command="handleItemCommand"
    />
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { ArrowDown } from '@/components/icons';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格组件 */
  const tableRef = ref(null);

  /** 表格列配置 */
  const columns = ref([
    { prop: 'username', label: '用户账号' },
    { prop: 'nickname', label: '用户名' },
    {
      columnKey: 'action',
      label: '操作',
      width: 128,
      align: 'center',
      slot: 'action'
    }
  ]);

  /** 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  /** 下拉菜单组件 */
  const moreDropdownRef = ref(null);

  /** 下拉菜单数据 */
  const moreDropdownItems = ref([]);

  /** 下拉菜单虚拟触发节点 */
  const moreDropdownVirtualRef = ref();

  /** 当前打开的下拉菜单对应的数据 */
  let moreDropdownCurrentData = null;

  /** 获取下拉菜单数据 */
  const getDropdownMenus = (item) => {
    console.log('getContextMenus:', item);
    // 可不同 item 返回不同的数据
    return [
      { title: '重置密码', command: 'password' },
      { title: '删除用户', command: 'delete', divided: true, danger: true }
    ];
  };

  /** 打开下拉菜单 */
  const openMoreDropdown = (triggerEl, item) => {
    if (
      triggerEl == null ||
      moreDropdownVirtualRef.value === triggerEl ||
      (moreDropdownCurrentData != null && moreDropdownCurrentData === item)
    ) {
      return;
    }
    moreDropdownRef.value && moreDropdownRef.value.handleClose();
    nextTick(() => {
      moreDropdownCurrentData = item;
      moreDropdownItems.value = getDropdownMenus(item) || [];
      moreDropdownVirtualRef.value = triggerEl;
      if (moreDropdownItems.value.length) {
        nextTick(() => {
          moreDropdownRef.value && moreDropdownRef.value.handleOpen();
        });
      }
    });
  };

  /** 下拉菜单项点击事件 */
  const handleItemCommand = (command) => {
    if (moreDropdownCurrentData == null) {
      return;
    }
    const row = moreDropdownCurrentData;
    if (command === 'delete') {
      console.log('删除用户:', row);
    } else if (command === 'password') {
      console.log('重置密码:', row);
    }
  };
</script>
