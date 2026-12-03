<template>
  <div style="padding: 16px 12px 0 12px">
    <ele-check-card
      v-model="checked"
      :items="items"
      :item-style="{ margin: '8px', padding: '8px 12px', display: 'flex' }"
      style="display: flex; flex-wrap: wrap"
    >
      <template #item="{ item }">
        <img
          :src="item.img"
          style="width: 98px; height: 28px; object-fit: contain"
        />
      </template>
    </ele-check-card>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const checked = ref();

  const items = ref([
    {
      value: 1,
      img: 'https://gw.alipayobjects.com/mdn/member_frontWeb/afts/img/A*oRlnSYAsgYQAAAAAAAAAAABkARQnAQ'
    },
    {
      value: 2,
      img: 'https://e.gitee.com/assets/images/wechatpay.png'
    },
    {
      value: 3,
      img: 'https://cn.unionpay.com/upowhtml/cn/resources/images/header/homepage-logo.png'
    }
  ]);
</script>
