<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-tree-select
        clearable
        filterable
        placeholder="请选择"
        v-model="selectedValue"
        :popper-width="240"
        :tree-props="treeProps"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { EleMessage, toTree } from 'ele-admin-plus';
  import { listMenus } from '@/api/system/menu';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 选中值 */
  const selectedValue = ref();

  /** 树属性 */
  const treeProps = reactive({
    height: 266,
    data: [],
    props: { value: 'menuId', label: 'title' },
    expandOnClickNode: false
  });

  listMenus()
    .then((list) => {
      treeProps.data = toTree({
        data: list,
        idField: 'menuId',
        parentIdField: 'parentId'
      });
    })
    .catch((e) => {
      EleMessage.error(e.message);
    });
</script>
