"use strict";
const vue = require("vue");
const EleImageViewer = require("../ele-image-viewer/index");
const util = require("./util");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleImageViewerProvider" },
  __name: "index",
  setup(__props, { expose: __expose }) {
    const {
      imageViewerRef,
      imageViewerProps,
      imageViewerVisible,
      opemImageViewer,
      removeImageViewer
    } = util.useImageViewerProvider();
    __expose({
      opemImageViewer,
      removeImageViewer,
      imageViewerRef
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
        vue.renderSlot(_ctx.$slots, "default"),
        vue.unref(imageViewerProps) ? (vue.openBlock(), vue.createBlock(EleImageViewer, vue.mergeProps({ key: 0 }, vue.unref(imageViewerProps), {
          ref_key: "imageViewerRef",
          ref: imageViewerRef,
          modelValue: vue.unref(imageViewerVisible),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => vue.isRef(imageViewerVisible) ? imageViewerVisible.value = $event : null)
        }), null, 16, ["modelValue"])) : vue.createCommentVNode("", true)
      ], 64);
    };
  }
});
module.exports = _sfc_main;
