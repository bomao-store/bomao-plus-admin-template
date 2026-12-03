<template>
  <div style="padding: 12px">
    <ele-drawer
      v-model="visible"
      title="I am the title"
      :size="300"
      :close-btn-style="{
        width: '38px',
        height: '38px',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        left: '-38px',
        top: '50%',
        marginTop: '-19px',
        color: '#fff',
        background: '#1677ff',
        borderRadius: '4px 0px 0px 4px'
      }"
      :body-style="{ color: '#FF1131' }"
      style="overflow: visible"
    >
      <div>Hi, there!</div>
    </ele-drawer>
    <el-button @click="onOpen">Open</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const visible = ref(false);

  const onOpen = () => {
    visible.value = true;
  };
</script>
