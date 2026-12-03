"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const vue = require("vue");
const TOOLTIP_KEY = /* @__PURE__ */ Symbol("tooltip");
function useTooltipProvider() {
  const tooltipRef = vue.ref(null);
  const tooltipVirtualRef = vue.shallowRef();
  const tooltipProps = vue.shallowRef({});
  const showTooltip = (triggerEl, props) => {
    if (triggerEl == null) {
      return;
    }
    if (tooltipVirtualRef.value === triggerEl) {
      tooltipProps.value = props || {};
      return;
    }
    tooltipRef.value && tooltipRef.value.hide();
    vue.nextTick(() => {
      tooltipProps.value = props || {};
      tooltipVirtualRef.value = triggerEl;
      if (!tooltipProps.value.disabled) {
        vue.nextTick(() => {
          tooltipRef.value && tooltipRef.value.onOpen();
        });
      }
    });
  };
  const removeTooltip = (triggerEl) => {
    if (!triggerEl || tooltipVirtualRef.value === triggerEl) {
      tooltipRef.value && tooltipRef.value.hide();
      tooltipVirtualRef.value = void 0;
    }
  };
  vue.provide(TOOLTIP_KEY, {
    showTooltip,
    removeTooltip,
    tooltipRef
  });
  return {
    tooltipRef,
    tooltipVirtualRef,
    tooltipProps,
    showTooltip,
    removeTooltip
  };
}
function useTooltip() {
  return vue.inject(TOOLTIP_KEY, null);
}
function useTooltipProviderPro() {
  const tooltipProvider = useTooltip();
  const {
    tooltipRef,
    tooltipVirtualRef,
    tooltipProps,
    showTooltip,
    removeTooltip
  } = useTooltipProvider();
  const showTooltipPro = (triggerEl, options) => {
    const func = tooltipProvider?.showTooltip || showTooltip;
    func(triggerEl, options);
  };
  const removeTooltipPro = (triggerEl) => {
    const func = tooltipProvider?.removeTooltip || removeTooltip;
    func(triggerEl);
  };
  return {
    tooltipRef,
    tooltipVirtualRef,
    tooltipProps,
    showTooltip: showTooltipPro,
    removeTooltip: removeTooltipPro
  };
}
exports.TOOLTIP_KEY = TOOLTIP_KEY;
exports.useTooltip = useTooltip;
exports.useTooltipProvider = useTooltipProvider;
exports.useTooltipProviderPro = useTooltipProviderPro;
