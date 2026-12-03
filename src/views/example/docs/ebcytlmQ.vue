<template>
  <div style="padding: 12px">
    <ele-printer
      ref="printerRef"
      margin="0mm 12mm 10mm 12mm"
      :header-style="{
        padding: '26px 0 2px 0',
        fontSize: '13px',
        borderBottom: '1px solid #666',
        marginBottom: '26px'
      }"
      :body-style="{ padding: '0 14px', fontSize: '17px', lineHeight: 2.5 }"
    >
      <template #header>
        <div style="color: #444">
          <img
            src="/favicon.ico"
            style="height: 15px; width: 15px; vertical-align: -2px"
          />
          <span> XXX公寓房屋租赁合同</span>
        </div>
        <div style="color: #888">电话：027-987654321</div>
      </template>
      <div style="page-break-after: always">打印内容1</div>
      <div style="page-break-after: always">打印内容2</div>
      <div>打印内容3</div>
    </ele-printer>
    <el-button @click="onPrint">打印</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const printerRef = ref(null);

  /* 打印 */
  const onPrint = () => {
    if (printerRef.value) {
      printerRef.value.print();
    }
  };
</script>
