<template>
  <div style="padding: 16px">
    <div style="margin-bottom: 16px">
      <!-- 单选回显 -->
      <regions-select
        component="text"
        :model-value="['420000', '420100', '420103']"
      />
    </div>
    <div>
      <!-- 多选回显 -->
      <regions-select
        component="text"
        :model-value="[
          ['420000', '420100', '420103'],
          ['420000', '420100', '420106'],
          ['420000', '420100', '420111']
        ]"
      />
    </div>
  </div>
</template>

<script setup>
  import RegionsSelect from '@/components/RegionsSelect/index.vue';
</script>
