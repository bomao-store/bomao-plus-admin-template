<template>
  <div style="padding: 12px">
    <ele-pagination
      v-model:current-page="page"
      v-model:page-size="limit"
      total="*"
      :has-next="hasNext"
      layout="prev, pager, next, sizes, jumper"
      :page-sizes="[5, 10, 20]"
    />
    <div v-for="item in data" :key="item.userId">姓名：{{ item.nickname }}</div>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue';
  import { pageUsers } from '@/api/system/user';

  const page = ref(1);

  const limit = ref(5);

  // total 为 '*' 时默认无限下一页, 可以通过 hasNext 属性标识是否还有下一页
  // 例如当返回的数据数量小于 limit 时就表示没有下一页了
  // 此时就可以设置 hasNext 为 false 下一页按钮就会禁用
  const hasNext = ref(true);

  //
  const data = ref([]);

  watch(
    [page, limit],
    () => {
      pageUsers({ page: page.value, limit: limit.value })
        .then((result) => {
          data.value = result.list;
          hasNext.value = data.value.length >= limit.value;
        })
        .catch((e) => {
          console.error(e);
        });
    },
    { immediate: true }
  );
</script>
