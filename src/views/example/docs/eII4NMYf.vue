<template>
  <div style="padding: 12px">
    <!-- 基本用法 -->
    <ele-watermark content="Ele Admin Plus" :gap="[60, 40]">
      <div style="height: 400px"></div>
    </ele-watermark>
    <!-- 多行水印 -->
    <div style="margin: 10px 0">多行水印:</div>
    <ele-watermark
      :content="['Ele Admin Plus', 'Happy Working']"
      :gap="[60, 40]"
    >
      <div style="height: 200px"></div>
    </ele-watermark>
    <!-- 图片水印 -->
    <div style="margin: 10px 0">图片水印:</div>
    <ele-watermark
      :height="30"
      :width="130"
      image="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original"
      :gap="[60, 40]"
    >
      <div style="height: 200px"></div>
    </ele-watermark>
  </div>
</template>
