<template>
  <div></div>
</template>

<script setup>
  import { onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { storeToRefs } from 'pinia';
  import { useTabStore } from '@/store/modules/tab';
  import { REDIRECT_PATH } from '@/config/setting';

  defineOptions({ name: 'RedirectLayout' });

  const { replace } = useRouter();
  const { params, query, path } = useRoute();
  const tabStore = useTabStore();
  const { tabs } = storeToRefs(tabStore);

  const from = Array.isArray(params.path) ? params.path.join('/') : params.path;

  onMounted(() => {
    tabs.value.forEach((t) => {
      if (t.refresh) {
        tabStore.tabSetItem({ key: t.key, refresh: false });
      }
    });
    const basePath = path.replace(`/${from}`, '').replace(REDIRECT_PATH, '');
    replace({ path: `${basePath}/${from}`, query });
  });
</script>
