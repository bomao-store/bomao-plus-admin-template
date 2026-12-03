<template>
  <div style="padding: 16px">
    <ele-avatar-group :data="data" :max-count="4" />
    <!-- 鼠标移入展开 -->
    <div style="margin: 8px 0">鼠标移入展开:</div>
    <ele-avatar-group
      hover-open
      :data="data"
      :item-style="{ borderWidth: '2px', marginLeft: '-18px' }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const data = ref([
    {
      label: 'SunSmile',
      value:
        'https://cdn.eleadmin.com/20200609/c184eef391ae48dba87e3057e70238fb.jpg'
    },
    {
      label: '你的名字很好听',
      value:
        'https://cdn.eleadmin.com/20200609/b6a811873e704db49db994053a5019b2.jpg'
    },
    {
      label: '全村人的希望',
      value:
        'https://cdn.eleadmin.com/20200609/948344a2a77c47a7a7b332fe12ff749a.jpg'
    },
    {
      label: 'Jasmine',
      value:
        'https://cdn.eleadmin.com/20200609/f6bc05af944a4f738b54128717952107.jpg'
    },
    {
      label: '酷酷的大叔',
      value:
        'https://cdn.eleadmin.com/20200609/2d98970a51b34b6b859339c96b240dcd.jpg'
    },
    {
      label: '管理员',
      value: 'https://cdn.eleadmin.com/20200610/avatar.jpg'
    }
  ]);
</script>
