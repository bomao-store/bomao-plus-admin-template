<template>
  <ele-watermark :content="watermark" :gap="[60, 40]">
    <DocLayout hash="e66PIZah">
      <ele-page>
        <ele-card>欢迎登录：{{ watermark }}</ele-card>
      </ele-page>
    </DocLayout>
  </ele-watermark>
</template>

<script setup>
  import { computed } from 'vue';
  import { useUserStore } from '@/store/modules/user';
  import DocLayout from './common/doc-layout.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userStore = useUserStore();

  const watermark = computed(() => userStore.info?.nickname);
</script>
