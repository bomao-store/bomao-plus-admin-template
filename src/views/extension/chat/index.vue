<template>
  <ele-page>
    <ele-card
          :bordered="true"
          :flex-table="true"
          :body-style="{ padding: 0 }"
          style="height: 100%"
        >
          <ai-chat
            style="height: 100%"
            :ai-sdk-option="{
              systemMessages: [
                { role: 'system', content: 'You are a helpful assistant.' }
              ]
            }"
          />
        </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';

  defineOptions({ name: 'ExtensionChat' });

  const active = ref<string>();
</script>
