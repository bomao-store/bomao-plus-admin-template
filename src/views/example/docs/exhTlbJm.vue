<template>
  <div style="padding: 12px">
    <ele-pro-table
      ref="tableRef"
      row-key="menuKey"
      :columns="columns"
      :datasource="datasource"
      :pagination="false"
      :lazy="true"
      :load="tableLoad"
      @done="handleDone"
    >
      <template #action="{ row }">
        <el-link
          type="primary"
          underline="never"
          @click="reloadChild(row, $event)"
          >刷新我的子级数据</el-link
        >
        <el-divider direction="vertical" />
        <el-link type="primary" underline="never" @click="reloadParent(row)"
          >刷新我父级的子级数据</el-link
        >
      </template>
    </ele-pro-table>
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { listMenus } from '@/api/system/menu';
  import dayjs from 'dayjs';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const tableRef = ref(null);

  const columns = ref([
    {
      prop: 'title',
      label: '菜单名称',
      minWidth: 160
    },
    {
      prop: 'path',
      label: '路由地址',
      minWidth: 228
    },
    {
      prop: 'updateTime',
      label: '更新时间',
      width: 220,
      align: 'center'
    },
    {
      columnKey: 'action',
      label: '操作',
      slot: 'action',
      width: 320
    }
  ]);

  const datasource = async ({ where, parent }) => {
    const now = Date.now();
    const data = await listMenus({ ...where, parentId: parent?.menuId || 0 });
    // 为子级数据记录父级的 ElTable 懒加载的 resolve 方法
    if (parent) {
      parent._oldChildrenLength = parent.children?.length || 0;
      data.forEach((d) => {
        if (parent && parent._tableResolve) {
          d._parentTableResolve = parent._tableResolve;
          d.parent = parent;
        }
      });
    }
    // 重设 key 以解决数据可能无法更新的问题
    data.forEach((d) => {
      d.menuKey = d.menuId + '-' + now;
      d.updateTime = dayjs(now).format('YYYY-MM-DD HH:mm:ss.SSS');
    });
    return data;
  };

  /** 重写树表格懒加载方法 */
  const tableLoad = (row, treeNode, resolve) => {
    // 记录 ElTable 懒加载的 resolve 方法, 刷新时需要这个方法来更新子级的数据
    row._tableResolve = resolve;
    tableRef.value?.reload?.(void 0, row, resolve);
  };

  /** 刷新节点的子级数据 */
  const reloadChild = (row, e) => {
    if (row._tableResolve) {
      tableRef.value?.reload?.(void 0, row, row._tableResolve);
      return;
    }
    const target = e.currentTarget;
    const $tr = target?.parentElement?.parentElement?.parentElement;
    const $icon = $tr?.querySelector?.('.el-table__expand-icon');
    $icon && $icon.click();
  };

  /** 刷新节点父级的子级数据 */
  const reloadParent = (row) => {
    if (row._parentTableResolve) {
      tableRef.value?.reload?.(void 0, row.parent, row._parentTableResolve);
    }
  };

  // 例如当节点删除后可使用 reloadParent 刷新父级的整个子级
  // 例如父级有添加子级的按钮, 添加完后可以使用 reloadChild 刷新自己的子级

  /** 表格数据加载完成事件 */
  const handleDone = ({ response }, parent) => {
    // 解决懒加载下子级无法清空
    if (parent && !response.length && parent._oldChildrenLength) {
      nextTick(() => {
        //console.log(parent);
        parent.hasChildren = false;
        parent.menuKey = parent.menuId + '-' + Date.now();
      });
    }
  };
</script>
