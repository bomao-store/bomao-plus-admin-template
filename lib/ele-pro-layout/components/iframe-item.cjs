"use strict";
const vue = require("vue");
const vueRouter = require("vue-router");
const util = require("../util");
const _hoisted_1 = ["src"];
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "iframe-item",
  props: {
    /** 菜单内嵌地址 */
    menuComponent: String
  },
  setup(__props) {
    const props = __props;
    const { currentRoute } = vueRouter.useRouter();
    const current = vue.unref(currentRoute);
    const iframeUrl = util.getIframeUrl(
      current.params,
      props.menuComponent || current.meta?.iframe
    );
    const iframeSrc = vue.ref(util.getIframeSrc(current.fullPath, iframeUrl));
    vue.watch(currentRoute, (to) => {
      const route = vue.unref(to);
      const url = util.getIframeUrl(
        route.params,
        props.menuComponent || route.meta?.iframe
      );
      if (!url || url !== iframeUrl) {
        return;
      }
      const src = util.getIframeSrc(route.fullPath, iframeUrl);
      if (iframeSrc.value !== src) {
        iframeSrc.value = src;
      }
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("iframe", {
        src: iframeSrc.value,
        class: "ele-admin-iframe"
      }, null, 8, _hoisted_1);
    };
  }
});
module.exports = _sfc_main;
