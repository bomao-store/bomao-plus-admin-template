"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const util = require("../../ele-tooltip-provider/util");
const props = require("../props");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "bubble-tool",
  props: {
    /** 图标 */
    icon: [String, Object, Function],
    /** 图标属性 */
    iconProps: Object,
    /** 图标样式 */
    iconStyle: [Object, Array, String],
    /** 文本 */
    tooltip: String,
    /** 文本提示属性 */
    tooltipProps: Object,
    /** 是否禁用状态 */
    disabled: Boolean,
    /** 按钮类型 */
    type: String
  },
  emits: {
    click: (_e) => true
  },
  setup(__props, { emit: __emit }) {
    const props$1 = __props;
    const emit = __emit;
    const chatProvider = vue.inject(props.CHAT_KEY, null);
    const tooltipProvider = util.useTooltip();
    const toolRef = vue.ref(null);
    const handleMouseover = (e) => {
      const triggerEl = e.currentTarget;
      if (!props$1.tooltip) {
        const f = tooltipProvider?.removeTooltip ?? chatProvider?.removeTooltip;
        f && f(triggerEl);
        return;
      }
      const option = {
        ...props.defaultTooltipProps,
        ...props$1.tooltipProps || {},
        content: props$1.tooltip
      };
      const func = tooltipProvider?.showTooltip ?? chatProvider?.showTooltip;
      func && func(triggerEl, option);
    };
    const handleClick = (e) => {
      if (!props$1.disabled) {
        emit("click", e);
      }
    };
    vue.onBeforeUnmount(() => {
      const f = tooltipProvider?.removeTooltip ?? chatProvider?.removeTooltip;
      f && f(toolRef.value);
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        ref_key: "toolRef",
        ref: toolRef,
        class: vue.normalizeClass(["ele-chat-bubble-tool", { "is-disabled": __props.disabled, "is-text": __props.type === "text" }]),
        onClick: handleClick,
        onMouseover: handleMouseover
      }, [
        vue.renderSlot(_ctx.$slots, "prefix"),
        __props.icon ? (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElIcon), vue.normalizeProps(vue.mergeProps({ key: 0 }, __props.iconProps || {})), {
          default: vue.withCtx(() => [
            (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(__props.icon), {
              style: vue.normalizeStyle(__props.iconStyle)
            }, null, 8, ["style"]))
          ]),
          _: 1
        }, 16)) : vue.createCommentVNode("", true),
        vue.renderSlot(_ctx.$slots, "default")
      ], 34);
    };
  }
});
module.exports = _sfc_main;
