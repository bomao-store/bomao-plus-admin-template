<template>
  <div style="padding: 16px">
    <el-button @click="onClick">翻译</el-button>
    <div style="margin-top: 16px">结果:</div>
    <div style="margin-top: 16px">{{ valuesResult }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import {
    useRegionsData,
    getValueLabel
  } from '@/components/RegionsSelect/util';

  /** 省市区数据 */
  const regionsData = useRegionsData();

  /** 翻译 */
  const onClick = () => {
    const values = ['420000', '420100', '420103'];
    const labels = getValueLabel(values, regionsData.value);
    console.log(labels); // 结果 ['湖北省', '武汉市', '江汉区']

    // 有多个时可以循环一下翻译
    const values2 = [
      ['420000', '420100', '420103'],
      ['420000', '420100', '420106'],
      ['420000', '420100', '420111']
    ];
    const result = [];
    values2.forEach((items) => {
      const labels = getValueLabel(items, regionsData.value);
      result.push(labels);
    });
    console.log(result); // 结果:
    // [['湖北省', '武汉市', '江汉区'], ['湖北省', '武汉市', '武昌区'], ['湖北省', '武汉市', '洪山区']]
    valuesResult.value = JSON.stringify(result);
  };

  const valuesResult = ref('');
</script>
