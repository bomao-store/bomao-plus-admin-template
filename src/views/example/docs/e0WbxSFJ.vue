<template>
  <div style="padding: 16px">
    <vue-draggable
      v-model="list"
      item-key="id"
      :animation="300"
      :set-data="() => void 0"
      class="demo-list"
    >
      <template #item="{ element }">
        <div class="demo-list-item">{{ element.name }}</div>
      </template>
    </vue-draggable>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import VueDraggable from 'vuedraggable';

  const list = ref([
    { id: 1, name: '项目0000001' },
    { id: 2, name: '项目0000002' },
    { id: 3, name: '项目0000003' },
    { id: 4, name: '项目0000004' },
    { id: 5, name: '项目0000005' }
  ]);
</script>

<style lang="scss" scoped>
  .demo-list {
    width: 214px;
    margin: 0 auto;
    max-width: 100%;
    min-height: 94px;
    border-radius: 4px;
    border: 1px solid hsla(0, 0%, 60%, 0.2);
    box-sizing: border-box;
    padding: 8px 8px 0 8px;
  }

  .demo-list-item {
    color: #fff;
    background: #1677ff;
    border-radius: 4px;
    padding: 8px 12px;
    margin-bottom: 8px;
    cursor: move;

    &.sortable-ghost {
      opacity: 0;
    }
  }
</style>
