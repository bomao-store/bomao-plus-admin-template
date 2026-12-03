<template>
  <div style="padding: 12px">
    <ele-edit-tag v-model="tags">
      <template #placeholder>
        <el-icon class="ele-edit-tag-add-icon" style="vertical-align: -3px">
          <plus />
        </el-icon>
        <span style="margin-left: 4px">New Tag</span>
      </template>
    </ele-edit-tag>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { Plus } from '@element-plus/icons-vue';

  const tags = ref(['标签一', '标签二', '标签三']);
</script>
