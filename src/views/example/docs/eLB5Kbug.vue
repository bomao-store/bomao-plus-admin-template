<template>
  <div style="padding: 12px">
    <ele-edit-tag
      ref="editTagRef"
      v-model="tags"
      :validator="validator"
      :tooltip-props="{ effect: 'danger', triggerKeys: [] }"
    />
  </div>
</template>

<script setup>
  import { nextTick, ref } from 'vue';

  const editTagRef = ref(null);

  const tags = ref(['标签一', '标签二', '标签三']);

  const validator = (value) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (value !== 'eleadmin') {
          //reject(new Error('只能输入eleadmin'));
          // 例如当输入 `a` 按回车校验失败提示 `只能输入eleadmin` ,
          // 此时如果不改变输入仍然是 `a` 直接按回车或输入框失去焦点不会再次触发验证,
          // 因为触发添加操作是监听的 el-input 的 change 事件，只有当输入改变后才会触发(例如改为 `b`),
          // 某些场景如请求接口时可能是接口限流或者用户网络波动导致的校验异常, 并不是代表不能为 `a` ,
          // 此时就需要再次回车继续对 `a` 校验, 可这样解决, 校验失败后清空输入框, 这样就可再次输入 `a` 了
          editTagRef.value?.inputRef?.clear?.();
          nextTick(() => {
            reject(new Error('只能输入eleadmin'));
          });
          return;
        }
        resolve();
      }, 1000);
    });
  };
</script>
