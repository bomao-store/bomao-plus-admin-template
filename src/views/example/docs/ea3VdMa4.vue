<template>
  <div style="padding: 12px">
    <div>{{ mobile ? '当前是移动端小屏幕' : '当前是PC大屏幕' }}</div>
    <div>{{ mobileDevice ? '当前是移动端触摸设备' : '当前是非触摸设备' }}</div>
  </div>
</template>

<script setup>
  import { useMobile, useMobileDevice } from '@/utils/use-mobile';

  const { mobile } = useMobile();
  // useMobile 是使用 window.matchMedia 实现的而不是 window.onresize 所以不用担心性能问题

  const { mobileDevice } = useMobileDevice();
  // mobile是判断屏幕尺寸(max-width: 768px)实现的,
  // mobileDevice是判断是否是触摸设备(pointer: coarse)实现的
  // 可根据业务场景使用不同的方法, useMobileDevice是v1.1.4新增
  // 例如需要在移动端小屏幕显示不同的列数、不同的界面布局可以使用useMobile
  // 需要在移动端触摸设备禁用拖拽、右键等功能时可以使用useMobileDevice
</script>
