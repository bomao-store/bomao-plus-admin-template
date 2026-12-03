<template>
  <div style="padding: 16px">
    <div style="max-width: 360px; margin-bottom: 16px">
      <regions-select ref="regionsRef" v-model="city" placeholder="请选择" />
    </div>
    <el-button @click="onClick">获取中文</el-button>
    <el-button @click="onClick2">打开下拉框</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RegionsSelect from '@/components/RegionsSelect/index.vue';

  const city = ref([]);

  const regionsRef = ref(null);

  const onClick = () => {
    const checked = regionsRef.value?.getCheckedNodes?.();
    console.log('选中的中文:', checked[0]?.pathLabels);
  };

  // RegionsSelect 只导出了 ElCascader 的 getCheckedNodes
  // 如果需要调用 ElCascader 的其它方法可以这样写
  const onClick2 = () => {
    regionsRef.value.cascaderRef?.togglePopperVisible?.();
  };
</script>
