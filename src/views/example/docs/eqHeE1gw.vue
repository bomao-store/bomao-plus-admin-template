<template>
  <div style="padding: 16px 16px 0 16px">
    <byte-md-viewer
      :value="content"
      :config="{ plugins: [gfm(), highlight()] }"
      style="max-width: 880px; margin: 0 auto; padding: 24px"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { getDemoMD } from '@/api/example';

  const content = ref('');

  getDemoMD()
    .then((res) => {
      content.value = res;
    })
    .catch((e) => {
      console.error(e);
    });
</script>
