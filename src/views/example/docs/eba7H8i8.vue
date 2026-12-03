<template>
  <pro-form-builder
    v-model="config"
    :componentData="componentData"
    style="height: 760px"
  >
    <!-- 自定义的组件建议在 ProForm 组件中添加(支持插槽和 itemTypeData 属性两种添加方式), -->
    <!-- 如果没有在 ProForm 中添加也可以直接在 ProFormBuilder 中添加 -->
    <template #myRoleSelect="{ item, modelValue, updateValue }">
      <el-select
        v-bind="item.props || {}"
        :modelValue="modelValue"
        @update:modelValue="updateValue"
        class="ele-fluid"
      >
        <el-option label="角色一" value="1" />
        <el-option label="角色二" value="2" />
      </el-select>
    </template>
    <template #myMenuSelect="{ item, modelValue, updateValue }">
      <el-select
        v-bind="item.props || {}"
        :modelValue="modelValue"
        @update:modelValue="updateValue"
        class="ele-fluid"
      >
        <el-option label="菜单一" value="1" />
        <el-option label="菜单二" value="2" />
      </el-select>
    </template>
  </pro-form-builder>
</template>

<script setup>
  import { ref, markRaw /* ,h */ } from 'vue';
  import ProFormBuilder from '@/components/ProFormBuilder/index.vue';
  import { defaultComponentData } from '@/components/ProFormBuilder/components/component-data';
  import { UserFilled, HomeFilled } from '@element-plus/icons-vue';

  /** 表单配置数据(即 ProForm 的属性) */
  const config = ref({});

  /** 组件库数据 */
  const componentData = ref([
    ...defaultComponentData,
    {
      // 分组名称
      name: '自定义的组件',
      // 分组组件库数据
      items: [
        {
          // 组件类型名称
          type: 'myRoleSelect',
          // 组件名称
          name: '我的角色选择器',
          // 组件缩略图组件, 缩略图需要一个 vue 组件, 建议自己写一个符合组件含义的组件
          cover: markRaw(UserFilled),
          // 如果需要缩略图为一个图片地址可以这样写:
          /*cover: h('img', {
                        src: 'https://cdn.eleadmin.com/20200610/4Z0QR2L0J1XStxBh99jVJ8qLfsGsOgjU.jpg',
                        style: { width: '100%', display: 'block' }
                    }),*/
          // 是否不显示在组件库列表中, 父子类型的容器组件一般需要子容器组件不显示在列表中
          hide: false, // 为 true 不显示在组件库列表中
          // 组件原本的预设属性, 方便右侧“属性设置”能够有正确的初始选中
          presetProps: {},
          // 组件在 ProForm 的默认属性, 方便“属性设置”能正确的选中以及生成 ElForm 代码能与 ProForm 效果一致
          defaultProps: {},
          // 组件在添加时的初始属性, 用于表单构建拖拽添加的时候设置一些初始属性值
          initialProps: { clearable: true },
          // 组件的强制保留属性, 方便“属性设置”能正确的选中以及生成 ElForm 代码能与 ProForm 效果一致
          reservedProps: {},
          // 右侧“属性设置”的内容, “属性设置”也是用的 ProForm 实现的, 所以值即为 ProForm 的 items 值
          configForm: [
            {
              label: '基础配置',
              prop: 'groupBasicLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '字段名称',
              prop: 'label',
              type: 'input'
            },
            {
              label: '字段属性',
              prop: 'prop',
              type: 'input'
            },
            {
              label: '是否必填',
              prop: 'required',
              type: 'switch',
              props: { activeValue: true, inactiveValue: false }
            },
            {
              label: '初始值',
              prop: 'initValue',
              type: 'input'
            },
            {
              label: '组件属性',
              prop: 'groupPropsLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '占位文本',
              prop: 'props.placeholder',
              type: 'input'
            },
            {
              label: '清除按钮',
              prop: 'props.clearable',
              type: 'switch',
              props: { activeValue: true, inactiveValue: false }
            },
            {
              label: '样式设置',
              prop: 'groupStylesLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '组件样式',
              prop: 'props.style',
              type: 'proFormBuilderStyleEdit'
            },
            {
              label: '组件类名',
              prop: 'props.class',
              type: 'proFormBuilderStyleEdit',
              props: { isClass: true }
            },
            {
              label: '事件设置',
              prop: 'groupEventsLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '选中值改变',
              prop: 'props.onChange',
              type: 'proFormBuilderEventEdit',
              props: { title: '设置 change 事件' }
            },
            {
              label: '高级设置',
              prop: 'groupAdvancedLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '显示条件',
              prop: 'vIf',
              type: 'proFormBuilderIfEdit',
              props: { title: '设置显示条件' }
            },
            {
              label: '开发者选项',
              prop: '__sourceCode',
              type: 'proFormBuilderSourceEdit',
              props: { title: '编辑源码' }
            }
          ],
          // 用于拖拽添加的时候设置一些 ProForm 的 items 中除 props 的其它初始属性值
          initialData: { required: true },
          // 用于生成 ElForm 代码时的组件名称, 适配 ElForm 代码生成必须要为一个独立的组件
          componentName: 'MyRoleSelect'
        },
        {
          type: 'myMenuSelect',
          name: '我的菜单选择器',
          cover: markRaw(HomeFilled),
          presetProps: {},
          defaultProps: {},
          initialProps: {},
          reservedProps: {},
          configForm: [
            {
              label: '基础配置',
              prop: 'groupBasicLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '字段名称',
              prop: 'label',
              type: 'input'
            },
            {
              label: '字段属性',
              prop: 'prop',
              type: 'input'
            },
            {
              label: '是否必填',
              prop: 'required',
              type: 'switch',
              props: { activeValue: true, inactiveValue: false }
            },
            {
              label: '初始值',
              prop: 'initValue',
              type: 'input'
            },
            {
              label: '组件属性',
              prop: 'groupPropsLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '占位文本',
              prop: 'props.placeholder',
              type: 'input'
            },
            {
              label: '清除按钮',
              prop: 'props.clearable',
              type: 'switch',
              props: { activeValue: true, inactiveValue: false }
            },
            {
              label: '样式设置',
              prop: 'groupStylesLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '组件样式',
              prop: 'props.style',
              type: 'proFormBuilderStyleEdit'
            },
            {
              label: '组件类名',
              prop: 'props.class',
              type: 'proFormBuilderStyleEdit',
              props: { isClass: true }
            },
            {
              label: '事件设置',
              prop: 'groupEventsLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '选中值改变',
              prop: 'props.onChange',
              type: 'proFormBuilderEventEdit',
              props: { title: '设置 change 事件' }
            },
            {
              label: '高级设置',
              prop: 'groupAdvancedLabel',
              type: 'label',
              props: { class: 'ele-pro-form-builder-props-group-label' }
            },
            {
              label: '显示条件',
              prop: 'vIf',
              type: 'proFormBuilderIfEdit',
              props: { title: '设置显示条件' }
            },
            {
              label: '开发者选项',
              prop: '__sourceCode',
              type: 'proFormBuilderSourceEdit',
              props: { title: '编辑源码' }
            }
          ],
          componentName: 'MyMenuSelect'
        }
      ]
    }
  ]);
</script>
