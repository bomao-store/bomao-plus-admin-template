<template>
  <div style="padding: 16px">
    <ele-cropper-modal
      v-model="visible"
      :src="avatar"
      :aspect-ratio="1"
      :modal-props="{ destroyOnClose: true }"
      @done="handleDone"
    />
    <img :src="avatar" @click="visible = true" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const avatar = ref('https://cdn.eleadmin.com/20200610/avatar.jpg');

  /** 是否显示裁剪弹窗 */
  const visible = ref(false);

  /** 裁剪完成回调 */
  const handleDone = (res) => {
    avatar.value = res;
    visible.value = false;
  };
</script>
