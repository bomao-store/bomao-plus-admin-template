<template>
  <div style="padding: 12px">
    <el-button @click="onPrintPdf">打印pdf</el-button>
  </div>
</template>

<script setup>
  import { EleMessage } from 'ele-admin-plus';
  import { printPdf } from 'ele-admin-plus/es/ele-printer/util';

  const onPrintPdf = () => {
    const loading = EleMessage.loading({
      message: '正在加载中..',
      mask: true,
      centered: true
    });
    printPdf({
      url: 'https://cdn.eleadmin.com/20200610/20200708224450.pdf',
      done: () => {
        loading.close();
      }
    });
  };
</script>
