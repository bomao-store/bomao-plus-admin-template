<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-tree-select
        ref="treeSelectRef"
        clearable
        placeholder="请选择"
        v-model="selectedValue"
        :popper-width="240"
        :tree-props="treeProps"
        :disabled="disabled"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive, onMounted } from 'vue';

  /** 树选择组件 */
  const treeSelectRef = ref(null);

  /** 选中值 */
  const selectedValue = ref();

  /** 树属性 */
  const treeProps = reactive({
    height: 266,
    data: [],
    expandOnClickNode: false
  });

  /** 禁用 */
  const disabled = ref(false);

  onMounted(() => {
    setTimeout(() => {
      const keys = [];
      let count = 0;
      const data = Array.from({ length: 20 }).map((_, i) => {
        count++;
        keys.push(count);
        return {
          id: count,
          label: `${String(count).padStart(5, '0')}-node-${i + 1}`,
          children: Array.from({ length: 20 }).map((_, j) => {
            count++;
            keys.push(count);
            return {
              id: count,
              label: `${String(count).padStart(5, '0')}-node-${i + 1}-${j + 1}`,
              children: Array.from({ length: 30 }).map((_, k) => {
                count++;
                const idStr = String(count).padStart(5, '0');
                return {
                  id: count,
                  label: `${idStr}-node-${i + 1}-${j + 1}-${k + 1}`
                };
              })
            };
          })
        };
      });
      treeProps.data = data;
      if (treeSelectRef.value && treeSelectRef.value.treeRef) {
        treeSelectRef.value.treeRef.setExpandedKeys(keys);
      }
    }, 100);
  });
</script>
