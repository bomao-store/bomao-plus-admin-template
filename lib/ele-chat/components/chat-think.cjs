"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const _hoisted_1 = { class: "ele-chat-think-status-text" };
const _hoisted_2 = { class: "ele-chat-think-content" };
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "chat-think",
  props: {
    /** 是否展开 */
    expanded: {
      type: Boolean,
      default: true
    },
    /** 是否是思考中 */
    thinking: Boolean,
    /** 思考中文案 */
    thinkingText: String,
    /** 已思考文案 */
    thoughtText: String
  },
  emits: {
    /** 更新展开状态事件 */
    "update:expanded": (_expanded) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isExpanded = vue.ref(props.expanded);
    const handleStatusClick = () => {
      isExpanded.value = !isExpanded.value;
      if (props.expanded !== isExpanded.value) {
        emit("update:expanded", isExpanded.value);
      }
    };
    vue.watch(
      () => props.expanded,
      (expanded) => {
        if (isExpanded.value !== expanded) {
          isExpanded.value = expanded;
        }
      }
    );
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-think", { "is-thinking": __props.thinking, "is-expanded": isExpanded.value }])
      }, [
        vue.createElementVNode("div", {
          class: "ele-chat-think-status",
          onClick: handleStatusClick
        }, [
          vue.createVNode(vue.unref(elementPlus.ElIcon), {
            class: vue.normalizeClass(["ele-chat-think-status-icon", { "is-loading": __props.thinking }])
          }, {
            default: vue.withCtx(() => [
              __props.thinking ? (vue.openBlock(), vue.createBlock(vue.unref(icons.LoadingDotOutlined), { key: 0 })) : (vue.openBlock(), vue.createBlock(vue.unref(icons.DeepThinkOutlined), { key: 1 }))
            ]),
            _: 1
          }, 8, ["class"]),
          vue.createElementVNode("div", _hoisted_1, vue.toDisplayString(__props.thinking ? __props.thinkingText : __props.thoughtText), 1),
          vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "ele-chat-think-status-expand" }, {
            default: vue.withCtx(() => [
              vue.createVNode(vue.unref(icons.ArrowDown))
            ]),
            _: 1
          })
        ]),
        vue.createElementVNode("div", _hoisted_2, [
          vue.renderSlot(_ctx.$slots, "default")
        ])
      ], 2);
    };
  }
});
module.exports = _sfc_main;
