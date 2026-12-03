<template>
  <div style="padding: 16px 16px 0 16px">
    <ele-check-card
      multiple
      v-model="checked"
      :items="items"
      :row="{ gutter: 12 }"
    >
      <template #item="{ item }">
        <div style="display: flex; padding: 18px 12px; height: 87px">
          <el-avatar :size="46" shape="square" :src="item.avatar" />
          <div style="flex: 1; overflow: hidden; padding-left: 12px">
            <ele-text size="md" type="heading">{{ item.title }}</ele-text>
            <ele-ellipsis size="sm" type="secondary" :max-line="3">
              {{ item.content }}
            </ele-ellipsis>
          </div>
        </div>
      </template>
    </ele-check-card>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  // 选中值
  const checked = ref([2]);

  // 数据
  const items = ref([
    {
      value: 1,
      title: 'ElementUI',
      content: 'Element 是一套为开发者、设计师和产品经理准备的组件库。',
      avatar:
        'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg',
      col: { md: 6, sm: 12, xs: 24, style: { marginBottom: '12px' } }
    },
    {
      value: 2,
      title: 'Vue.js',
      content: 'Vue 是一套用于构建用户界面的渐进式框架。',
      avatar:
        'https://cdn.eleadmin.com/20200609/b6a811873e704db49db994053a5019b2.jpg',
      col: { md: 6, sm: 12, xs: 24, style: { marginBottom: '12px' } }
    },
    {
      value: 3,
      title: 'Vue Router',
      content: 'Vue Router 是 Vue.js 官方的路由管理器。',
      avatar:
        'https://cdn.eleadmin.com/20200609/f6bc05af944a4f738b54128717952107.jpg',
      col: { md: 6, sm: 12, xs: 24, style: { marginBottom: '12px' } }
    }
  ]);
</script>
