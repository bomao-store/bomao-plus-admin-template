<template>
  <DocLayout hash="exLYasK7">
    <ele-page plain hide-footer>
      <ele-page>
        <ele-card header="Card title">
          <div>Card content</div>
          <div>Card content</div>
          <div>Card content</div>
        </ele-card>
      </ele-page>
      <!-- 底部工具栏 -->
      <ele-bottom-bar teleported>
        <div>Some Text</div>
        <template #extra>
          <el-button type="primary">提交</el-button>
        </template>
      </ele-bottom-bar>
    </ele-page>
  </DocLayout>
</template>

<script setup>
  import DocLayout from './common/doc-layout.vue';
</script>
