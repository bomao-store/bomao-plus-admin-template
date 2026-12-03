<template>
  <div style="padding: 12px">
    <el-tree
      :data="data"
      highlight-current
      node-key="menuId"
      :props="{ label: 'menuName' }"
      :default-expand-all="true"
      @node-contextmenu="handleTreeContextmenu"
    />
    <ele-dropdown
      ref="ctxMenuDropdownRef"
      trigger="contextmenu"
      :trigger-keys="[]"
      :persistent="false"
      component-type="pro"
      :prevent-contextmenu="true"
      :virtual-triggering="true"
      :virtual-ref="ctxMenuDropdownVirtualRef"
      :disabled="!ctxMenuDropdownItems.length"
      :items="ctxMenuDropdownItems"
      :popper-style="ctxMenuDropdownStyle"
      @command="handleItemCommand"
    />
  </div>
</template>

<script setup>
  import { ref, nextTick, reactive, markRaw } from 'vue';
  import { queryChild } from 'ele-admin-plus';
  import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined
  } from '@/components/icons';

  /** 树形数据 */
  const data = ref([
    {
      menuId: 1,
      menuName: '系统管理',
      children: [
        { menuId: 2, menuName: '用户管理' },
        { menuId: 3, menuName: '角色管理' }
      ]
    },
    { menuId: 4, menuName: '日志管理' }
  ]);

  /** 右键菜单组件 */
  const ctxMenuDropdownRef = ref(null);

  /** 右键菜单数据 */
  const ctxMenuDropdownItems = ref([]);

  /** 右键菜单虚拟触发节点 */
  const ctxMenuDropdownVirtualRef = ref();

  /** 当前打开的右键菜单对应的数据 */
  let ctxMenuCurrentData = null;

  /** 右键菜单调整显示位置在右键鼠标触发的位置 */
  const ctxMenuDropdownStyle = reactive({ marginLeft: '0px' });

  /** 获取右键菜单数据 */
  const getContextMenus = (item) => {
    console.log('getContextMenus:', item);
    // 可不同 item 返回不同的数据
    return [
      { title: '添加', command: 'add', icon: markRaw(PlusOutlined) },
      { title: '修改', command: 'edit', icon: markRaw(EditOutlined) },
      {
        title: '删除',
        command: 'del',
        icon: markRaw(DeleteOutlined),
        divided: true,
        danger: true
      }
    ];
  };

  /** 打开右键菜单 */
  const openCtxMenuDropdown = (triggerEl, item) => {
    ctxMenuDropdownRef.value && ctxMenuDropdownRef.value.handleClose();
    nextTick(() => {
      ctxMenuCurrentData = item;
      ctxMenuDropdownItems.value = getContextMenus(item) || [];
      ctxMenuDropdownVirtualRef.value = triggerEl;
      if (ctxMenuDropdownItems.value.length) {
        nextTick(() => {
          ctxMenuDropdownRef.value && ctxMenuDropdownRef.value.handleOpen();
        });
      }
    });
  };

  /** 右键菜单项点击事件 */
  const handleItemCommand = (command) => {
    if (ctxMenuCurrentData == null) {
      return;
    }
    if (command === 'add') {
      console.log('点击了添加:', ctxMenuCurrentData);
    } else if (command === 'edit') {
      console.log('点击了修改:', ctxMenuCurrentData);
    } else if (command === 'del') {
      console.log('点击了删除:', ctxMenuCurrentData);
    }
  };

  /** 树组件右键事件 */
  const handleTreeContextmenu = (e, item) => {
    const triggerEl = queryChild(e.currentTarget, 'el-tree-node__content');
    const rect = triggerEl.getBoundingClientRect();
    ctxMenuDropdownStyle.marginLeft = `${e.clientX - rect.left - rect.width / 2}px`;
    openCtxMenuDropdown(triggerEl, item);
  };
</script>
