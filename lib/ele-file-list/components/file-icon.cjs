"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const _hoisted_1 = ["src"];
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "file-icon",
  props: {
    /** 文件名称 */
    fileName: String,
    /** 是否是目录 */
    isDirectory: Boolean,
    /** 后缀对应的图标 */
    icons: Array
  },
  setup(__props) {
    const props = __props;
    const icon = vue.computed(() => {
      const { icons, fileName, isDirectory } = props;
      if (!icons) {
        return;
      }
      if (isDirectory) {
        return icons.find((d) => d.type === "dir")?.icon;
      }
      if (fileName) {
        const icon2 = icons.find(
          (d) => d.suffixes && d.suffixes.some((t) => fileName.endsWith(t))
        )?.icon;
        if (icon2) {
          return icon2;
        }
      }
      return icons.find((d) => d.type === "file")?.icon;
    });
    return (_ctx, _cache) => {
      return icon.value ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
        typeof icon.value === "string" ? (vue.openBlock(), vue.createElementBlock("img", {
          key: 0,
          src: icon.value
        }, null, 8, _hoisted_1)) : (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElIcon), { key: 1 }, {
          default: vue.withCtx(() => [
            (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(icon.value)))
          ]),
          _: 1
        }))
      ], 64)) : vue.createCommentVNode("", true);
    };
  }
});
module.exports = _sfc_main;
