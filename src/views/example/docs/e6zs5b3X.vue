<template>
  <div style="padding: 16px 12px 0 12px">
    <div style="max-width: 280px">
      <ele-tree-select
        clearable
        multiple
        placeholder="请选择"
        v-model="selectedValue"
        :popper-width="240"
        :tree-props="treeProps"
        :max-tag-count="1"
      />
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive, onMounted } from 'vue';

  /** 选中值 */
  const selectedValue = ref([]);

  /** 树属性 */
  const treeProps = reactive({
    height: 266,
    data: [],
    checkStrictly: false,
    expandOnClickNode: true
  });

  onMounted(() => {
    setTimeout(() => {
      let count = 0;
      const data = Array.from({ length: 20 }).map((_, i) => {
        count++;
        return {
          id: count,
          label: `${String(count).padStart(5, '0')}-node-${i + 1}`,
          children: Array.from({ length: 20 }).map((_, j) => {
            count++;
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
    }, 100);
  });
</script>
