<template>
  <div style="padding: 12px">
    <div>
      <div
        v-for="item in data"
        :key="item.userId"
        style="display: flex; margin-bottom: 18px"
      >
        <div>账号：{{ item.username }}</div>
        <div style="margin-left: 20px">姓名：{{ item.nickname }}</div>
      </div>
    </div>
    <ele-pagination
      v-model:current-page="page"
      v-model:page-size="limit"
      :total="total"
      :page-sizes="[5, 10, 20]"
      layout="total, prev, pager, next, sizes"
    />
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const page = ref(1);

  const limit = ref(5);

  const total = ref(0);

  const data = ref([]);

  watch(
    [page, limit],
    () => {
      pageUsers({ page: page.value, limit: limit.value })
        .then((result) => {
          total.value = result.count;
          data.value = result.list;
        })
        .catch((e) => {
          console.error(e);
        });
    },
    { immediate: true }
  );
</script>
