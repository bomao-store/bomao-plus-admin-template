<template>
  <ele-pro-layout
    :menus="menus"
    :tabs="tabs"
    :menuScrollToActive="false"
    :collapse="collapse"
    @update:collapse="updateCollapse"
    @bodySizeChange="handleBodySizeChange"
  >
    <template #left>
      <layout-tool @click="updateCollapse(!collapse)">
        <el-icon style="transform: scale(1.14)">
          <MenuUnfoldOutlined v-if="collapse" />
          <MenuFoldOutlined v-else />
        </el-icon>
      </layout-tool>
    </template>
    <template #right>
      <layout-tool ref="darkSwitchRef" class="dark-switch">
        <el-switch
          :active-action-icon="MoonOutlined"
          :inactive-action-icon="SunOutlined"
          :model-value="darkMode"
          @update:modelValue="updateDarkMode"
        />
      </layout-tool>
    </template>
    <slot></slot>
  </ele-pro-layout>
</template>

<script setup>
  import { ref } from 'vue';

  import {
    LinkOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    MoonOutlined,
    SunOutlined
  } from '@/components/icons';
  import { storeToRefs } from 'pinia';
  import { useThemeStore } from '@/store/modules/theme';
  import { LayoutTool } from 'ele-admin-plus';
  import { doWithTransition } from '@/utils/common';

  const props = defineProps({
    hash: String
  });

  const menus = [
    {
      path: `/docs/${props.hash}`,
      meta: { title: '示例', icon: LinkOutlined }
    }
  ];

  const tabs = [];

  const themeStore = useThemeStore();
  const { collapse, darkMode, weakMode } = storeToRefs(themeStore);

  const updateCollapse = (value) => {
    themeStore.setValue('collapse', value).catch((e) => console.error(e));
  };

  const handleBodySizeChange = ({ width }) => {
    themeStore
      .setValue('contentWidth', width ?? null)
      .catch((e) => console.error(e));
  };

  const darkSwitchRef = ref(null);

  const updateDarkMode = (isDark) => {
    doWithTransition(
      () => themeStore.setValue('darkMode', isDark),
      darkSwitchRef.value?.$el?.querySelector?.('.el-switch__action'),
      weakMode.value ? isDark : !isDark
    );
  };
</script>

<style lang="scss" scoped>
  .dark-switch {
    padding: 0 6px;
    position: relative;

    :deep(.el-switch) {
      height: 22px;
      line-height: 22px;
      position: static;

      .el-switch__core {
        --el-switch-off-color: var(--el-border-color-extra-light);
        --el-switch-on-color: var(--el-border-color-extra-light);
        height: 22px;
        border-radius: 11px;
        border: 1px solid var(--el-border-color);

        .el-switch__action {
          color: var(--el-text-color-regular);
          background: var(--el-bg-color);
          width: 18px;
          height: 18px;
          font-size: 12px;
          left: 1.35px;
        }
      }

      &.is-checked .el-switch__core .el-switch__action {
        left: calc(100% - 19.35px);
      }

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
      }
    }
  }
</style>
