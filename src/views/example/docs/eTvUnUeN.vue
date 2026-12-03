<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <el-tree-select
        lazy
        :load="loadTreeData"
        multiple
        clearable
        show-checkbox
        check-strictly
        check-on-click-node
        node-key="menuId"
        :props="{ label: 'title' }"
        v-model="selectedValue"
        placeholder="请选择"
        class="ele-fluid"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 选中值 */
  const selectedValue = ref([]);

  /** 懒加载 */
  const loadTreeData = (node, resolve) => {
    listMenus({ parentId: node.level === 0 ? 0 : node.data.menuId })
      .then((data) => {
        resolve(data);
      })
      .catch((e) => {
        EleMessage.error(e.message);
        resolve([]);
      });
  };
</script>
