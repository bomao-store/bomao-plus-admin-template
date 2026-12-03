"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const util = require("../../ele-tooltip-provider/util");
const util$1 = require("../../ele-dropdown-provider/util");
const props = require("../props");
const _hoisted_1 = {
  key: 0,
  class: "ele-chat-input-tool-loading"
};
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "input-tool",
  props: props.chatInputToolProps,
  emits: {
    click: (_e) => true
  },
  setup(__props, { emit: __emit }) {
    const props$1 = __props;
    const emit = __emit;
    const chatProvider = vue.inject(props.CHAT_KEY, null);
    const tooltipProvider = util.useTooltip();
    const dropdownProvider = util$1.useDropdown();
    const toolRef = vue.ref(null);
    const openDropdown = (triggerEl) => {
      if (!props$1.dropdownItems?.length) {
        const f = dropdownProvider?.removeDropdown ?? chatProvider?.removeDropdown;
        f && f(triggerEl);
        return;
      }
      const option = {
        trigger: "click",
        placement: "top-start",
        popperOptions: {
          modifiers: [{ name: "offset", options: { offset: [0, 6] } }]
        },
        ...props$1.dropdownProps || {}
      };
      const func = dropdownProvider?.openDropdown ?? chatProvider?.openDropdown;
      func && func(triggerEl, props$1.dropdownItems, option);
    };
    const handleMouseover = (e) => {
      const triggerEl = e.currentTarget;
      if (props$1.dropdownProps?.trigger === "hover") {
        openDropdown(triggerEl);
      }
      if (props$1.button || !props$1.label) {
        const ft = tooltipProvider?.removeTooltip ?? chatProvider?.removeTooltip;
        ft && ft(triggerEl);
        return;
      }
      const option = {
        ...props.defaultTooltipProps,
        ...props$1.tooltipProps || {},
        content: props$1.label
      };
      const func = tooltipProvider?.showTooltip ?? chatProvider?.showTooltip;
      func && func(triggerEl, option);
    };
    const handleClick = (e) => {
      if (!props$1.disabled) {
        if (props$1.dropdownProps?.trigger !== "hover") {
          openDropdown(e.currentTarget);
        }
        emit("click", e);
      }
    };
    vue.onBeforeUnmount(() => {
      const ft = tooltipProvider?.removeTooltip ?? chatProvider?.removeTooltip;
      ft && ft(toolRef.value);
      const f = dropdownProvider?.removeDropdown ?? chatProvider?.removeDropdown;
      f && f(toolRef.value);
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        ref_key: "toolRef",
        ref: toolRef,
        class: vue.normalizeClass(["ele-chat-input-tool", {
          "is-primary": _ctx.type === "primary",
          "is-btn": !!_ctx.button,
          "is-round": _ctx.round,
          "is-selected": _ctx.selected,
          "is-disabled": _ctx.disabled,
          "is-loading": _ctx.loading
        }]),
        onClick: handleClick,
        onMouseover: handleMouseover
      }, [
        vue.renderSlot(_ctx.$slots, "prefix"),
        _ctx.loading ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
          vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "is-loading" }, {
            default: vue.withCtx(() => [
              vue.createVNode(vue.unref(icons.LoadingOutlined))
            ]),
            _: 1
          })
        ])) : _ctx.icon ? (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElIcon), vue.mergeProps({ key: 1 }, _ctx.iconProps || {}, { class: "ele-chat-input-tool-icon" }), {
          default: vue.withCtx(() => [
            (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(_ctx.icon), {
              style: vue.normalizeStyle(_ctx.iconStyle)
            }, null, 8, ["style"]))
          ]),
          _: 1
        }, 16)) : vue.createCommentVNode("", true),
        _ctx.button && _ctx.label ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 2,
          style: vue.normalizeStyle(_ctx.labelStyle),
          class: "ele-chat-input-tool-label"
        }, vue.toDisplayString(_ctx.label), 5)) : vue.createCommentVNode("", true),
        vue.renderSlot(_ctx.$slots, "default")
      ], 34);
    };
  }
});
module.exports = _sfc_main;
