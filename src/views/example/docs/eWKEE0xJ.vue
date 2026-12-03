<template>
  <div style="overflow: auto">
    <div style="display: flex; align-items: center">
      <div>表格/网格模式：</div>
      <el-switch v-model="grid" size="small" />
    </div>
    <ele-file-list
      :data="data"
      :grid="grid"
      :style="{ minWidth: grid ? void 0 : '480px' }"
    >
      <!-- 例如自定义图标加点自己的样式，以及在左上角加个小红点 -->
      <template #icon="{ icon }">
        <img :src="icon" style="border-radius: 50%" />
        <div
          :style="{
            width: '8px',
            height: '8px',
            background: 'red',
            borderRadius: '50%',
            position: 'absolute',
            top: '6px',
            left: '6px'
          }"
        ></div>
      </template>
      <!-- 例如自定义标题显示两行 -->
      <template #title="{ item }">
        <div class="ele-file-list-item-title" style="line-height: 1.2">
          <div>{{ item.name }}</div>
          <div style="font-size: 12px; margin-top: 2px; opacity: 0.6">
            {{ item.updateTime }}
          </div>
        </div>
      </template>
    </ele-file-list>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    {
      key: 1,
      name: 'avatar.jpg',
      url: 'http://v2.eleadmin.com/api/file/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      thumbnail:
        'http://v2.eleadmin.com/api/file/thumbnail/20220722/19b623b787514f8eb7d1e8edf2e9ff15.jpg',
      length: '12.5KB',
      updateTime: '2022-07-22 16:08:31',
      isDirectory: false
    }
  ]);

  const grid = ref(true);
</script>
