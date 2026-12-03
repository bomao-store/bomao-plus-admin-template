"use strict";
const vue = require("vue");
const receiver = require("../ele-config-provider/receiver");
const EleModal = require("../ele-modal/index");
const EleCropper = require("../ele-cropper/index");
const props = require("./props");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleCropperModal" },
  __name: "index",
  props: props.cropperModalProps,
  emits: props.cropperModalEmits,
  setup(__props, { emit: __emit }) {
    const props2 = __props;
    const emit = __emit;
    const { lang } = receiver.useLocale("cropper", props2);
    const updateModelValue = (value) => {
      emit("update:modelValue", value);
    };
    const handleInit = (cropperInstance) => {
      emit("init", cropperInstance);
    };
    const handleDone = (result) => {
      emit("done", result);
    };
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createBlock(EleModal, vue.mergeProps({
        width: "660px",
        title: vue.unref(lang).title
      }, _ctx.modalProps || {}, {
        modelValue: _ctx.modelValue,
        "onUpdate:modelValue": updateModelValue
      }), vue.createSlots({
        default: vue.withCtx(() => [
          vue.createVNode(EleCropper, {
            height: _ctx.height,
            src: _ctx.src,
            imageType: _ctx.imageType,
            accept: _ctx.accept,
            tools: _ctx.tools,
            preview: _ctx.preview,
            previewWidth: _ctx.previewWidth,
            toBlob: _ctx.toBlob,
            options: _ctx.options,
            croppedOptions: _ctx.croppedOptions,
            aspectRatio: _ctx.aspectRatio,
            tooltip: _ctx.tooltip,
            tooltipProps: _ctx.tooltipProps,
            beforeUploadClick: _ctx.beforeUploadClick,
            responsive: _ctx.responsive,
            locale: _ctx.locale,
            onInit: handleInit,
            onDone: handleDone
          }, null, 8, ["height", "src", "imageType", "accept", "tools", "preview", "previewWidth", "toBlob", "options", "croppedOptions", "aspectRatio", "tooltip", "tooltipProps", "beforeUploadClick", "responsive", "locale"])
        ]),
        _: 2
      }, [
        vue.renderList(Object.keys(_ctx.$slots).filter((k) => k !== "default"), (name) => {
          return {
            name,
            fn: vue.withCtx((slotProps) => [
              vue.renderSlot(_ctx.$slots, name, vue.normalizeProps(vue.guardReactiveProps(slotProps || {})))
            ])
          };
        })
      ]), 1040, ["title", "modelValue"]);
    };
  }
});
module.exports = _sfc_main;
