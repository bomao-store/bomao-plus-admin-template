<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :highlight-current-row="true"
      @row-contextmenu="handleRowContextmenu"
    />
    <ele-dropdown
      ref="ctxMenuDropdownRef"
      trigger="click"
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
  import { ref, reactive, nextTick, markRaw } from 'vue';
  import {
    LockOutlined,
    EditOutlined,
    DeleteOutlined,
    DownloadOutlined,
    LinkOutlined
  } from '@/components/icons';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表格组件 */
  const tableRef = ref(null);

  /** 表格列配置 */
  const columns = ref([
    { prop: 'username', label: '用户账号' },
    { prop: 'nickname', label: '用户名' }
  ]);

  /** 表格数据源 */
  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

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
      { title: '重置密码', command: 'psw', icon: markRaw(LockOutlined) },
      { title: '修改用户', command: 'edit', icon: markRaw(EditOutlined) },
      {
        title: '导出用户',
        command: 'export',
        icon: markRaw(DownloadOutlined),
        children: [
          {
            title: '导出XLS',
            command: 'exportXlsx',
            icon: markRaw(LinkOutlined)
          },
          {
            title: '导出CSV',
            command: 'exportCsv',
            icon: markRaw(LinkOutlined)
          },
          {
            title: '导出HTML',
            command: 'exportHtml',
            icon: markRaw(LinkOutlined)
          }
        ]
      },
      {
        title: '删除用户',
        command: 'del',
        icon: markRaw(DeleteOutlined),
        danger: true,
        divided: true
      }
    ];
  };

  /** 打开右键菜单 */
  const openCtxMenuDropdown = (triggerEl, row) => {
    ctxMenuDropdownRef.value && ctxMenuDropdownRef.value.handleClose();
    nextTick(() => {
      ctxMenuCurrentData = row;
      ctxMenuDropdownItems.value = getContextMenus(row) || [];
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
    const row = ctxMenuCurrentData;
    if (row == null) {
      return;
    }
    if (command === 'psw') {
      console.log('点击了重置密码:', row);
    } else if (command === 'edit') {
      console.log('点击了修改:', row);
    } else if (command === 'del') {
      console.log('点击了删除:', row);
    } else if (command === 'exportXlsx') {
      console.log('点击了导出XLS:', row);
    } else if (command === 'exportCsv') {
      console.log('点击了导出CSV:', row);
    } else if (command === 'exportHtml') {
      console.log('点击了导出HTML:', row);
    }
  };

  /** 表格行右键事件 */
  const handleRowContextmenu = (row, _column, e) => {
    e.preventDefault();
    e.stopPropagation();
    const rowEl = e.currentTarget;
    const rect = rowEl.getBoundingClientRect();
    ctxMenuDropdownStyle.marginLeft = `${e.clientX - rect.left - rect.width / 2}px`;
    tableRef.value?.setCurrentRow?.(row);
    openCtxMenuDropdown(rowEl, row);
  };
</script>
