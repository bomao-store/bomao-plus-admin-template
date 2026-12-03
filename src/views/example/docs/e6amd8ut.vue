<template>
  <div style="padding: 16px 16px 0 16px">
    <dict-data code="sex" v-model="sex1" placeholder="请选择性别" />
    <div style="margin-top: 16px">
      <dict-data code="sex" v-model="sex2" placeholder="请选择性别" />
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  // 这里字典返回的数据格式为:
  // [{"dictDataCode": "1", "dictDataName": "男"}, {"dictDataCode": "2", "dictDataName": "女"}]
  // dictDataCode 为 string 类型, 所以 v-model 绑定的值也要为 string 类型而非 number 类型

  // 类型一致时就可以正常回显(回显 `男`)
  const sex1 = ref('1');

  // 类型不一致时就无法回显(会回显 `1` 而不是 `男`)
  const sex2 = ref(1);
</script>
