"use strict";
const vue = require("vue");
const EleTooltip = require("../ele-tooltip/index");
const util = require("./util");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleTooltipProvider" },
  __name: "index",
  setup(__props, { expose: __expose }) {
    const {
      tooltipRef,
      tooltipVirtualRef,
      tooltipProps,
      showTooltip,
      removeTooltip
    } = util.useTooltipProvider();
    __expose({
      showTooltip,
      removeTooltip,
      tooltipRef
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
        vue.renderSlot(_ctx.$slots, "default"),
        vue.unref(tooltipVirtualRef) ? (vue.openBlock(), vue.createBlock(EleTooltip, vue.mergeProps({
          key: 0,
          persistent: false
        }, vue.unref(tooltipProps), {
          ref_key: "tooltipRef",
          ref: tooltipRef,
          virtualTriggering: true,
          virtualRef: vue.unref(tooltipVirtualRef)
        }), null, 16, ["virtualRef"])) : vue.createCommentVNode("", true)
      ], 64);
    };
  }
});
module.exports = _sfc_main;
