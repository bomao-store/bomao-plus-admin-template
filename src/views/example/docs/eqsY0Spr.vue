<!-- 给表格设置 height="calc(100vh - 160px)" 也能实现, 但这种需要自己去思考应该减去多少 px -->
<!-- 而实现表格高度自适应铺满就是指的不需要自己去思考应该减多少 px -->
<template>
  <DocLayout hash="eqsY0Spr">
    <div
      style="
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto;
        padding: 12px;
      "
    >
      <div>
        <div>其它内容</div>
        <div>其它内容</div>
        <div>其它内容</div>
      </div>
      <ele-data-table
        height="100%"
        row-key="userId"
        :columns="columns"
        :data="data"
        style="flex: 1"
      />
      <div>
        <div>其它内容</div>
        <div>其它内容</div>
        <div>其它内容</div>
      </div>
    </div>
  </DocLayout>
</template>

<script setup>
  import { ref } from 'vue';
  import { listUsers } from '@/api/system/user';
  import DocLayout from './common/doc-layout.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const data = ref([]);

  listUsers().then((list) => {
    data.value = list;
  });
</script>
