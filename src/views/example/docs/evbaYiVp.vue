<template>
  <div style="padding: 16px 12px 0 12px">
    <ele-check-card
      multiple
      :arrow="false"
      :bordered="false"
      v-model="checked"
      :items="items"
      class="check-tag"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const checked = ref(['看电影']);

  const items = ref([
    { value: '看电影' },
    { value: '听音乐' },
    { value: '打篮球' },
    { value: '阅读' }
  ]);
</script>

<style lang="scss" scoped>
  .check-tag {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    box-sizing: border-box;
    padding-left: 12px;

    :deep(.ele-check-card) {
      font-size: 13px;
      height: 23px;
      line-height: 23px;
      padding: 0 8px;
      margin: 0 8px 8px 0;
      border-radius: 4px;

      &:not(.is-disabled):not(.is-checked):hover {
        background: var(--el-fill-color-light);
      }

      &.is-checked {
        color: #fff;
        background: var(--el-color-primary);
      }

      &.is-disabled {
        background: none;
        opacity: 1;

        &.is-checked {
          color: var(--el-disabled-text-color);
          background: var(--el-disabled-bg-color);
        }
      }
    }
  }
</style>
