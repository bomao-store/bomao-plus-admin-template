<template>
  <div style="padding: 16px">
    <vue-draggable
      v-model="grid"
      item-key="id"
      :animation="300"
      :set-data="() => void 0"
      class="demo-grid"
    >
      <template #item="{ element }">
        <div class="demo-grid-item">{{ element.name }}</div>
      </template>
    </vue-draggable>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import VueDraggable from 'vuedraggable';

  const grid = ref([
    { id: 1, name: '001' },
    { id: 2, name: '002' },
    { id: 3, name: '003' },
    { id: 4, name: '004' },
    { id: 5, name: '005' },
    { id: 6, name: '006' }
  ]);
</script>

<style lang="scss" scoped>
  .demo-grid {
    width: 600px;
    margin: 0 auto;
    max-width: 100%;
    min-height: 94px;
    border-radius: 4px;
    border: 1px solid hsla(0, 0%, 60%, 0.2);
    box-sizing: border-box;
    padding: 8px;
    display: grid;
    grid-gap: 8px 8px;
    grid-template-columns: repeat(3, 1fr);
  }

  .demo-grid-item {
    color: #fff;
    background: #1677ff;
    border-radius: 4px;
    text-align: center;
    padding: 28px 0;
    cursor: move;

    &.sortable-ghost {
      opacity: 0;
    }
  }
</style>
