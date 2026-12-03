<template>
  <div>{{ hash }}</div>
</template>

<script setup>
  import { ref } from 'vue';
  import { uuid } from 'ele-admin-plus';
  import { routes } from '@/router/routes';

  const hash = ref('');

  const randomPath = () => {
    const paths = routes.map((route) => route.path);
    const path = `/e${uuid(7)}`;
    if (paths.includes(path)) {
      randomPath();
      return;
    }
    hash.value = path;
  };

  randomPath();
</script>
