"use strict";
const vue = require("vue");
const EleModalRender = require("../ele-modal-render");
const util = require("../ele-modal-render/util");
const EleDropdown = require("../ele-dropdown/index");
const util$1 = require("../ele-dropdown-provider/util");
const ElePopconfirm = require("../ele-popconfirm/index");
const util$2 = require("../ele-popconfirm-provider/util");
const EleTooltip = require("../ele-tooltip/index");
const util$3 = require("../ele-tooltip-provider/util");
const EleImageViewer = require("../ele-image-viewer/index");
const util$4 = require("../ele-image-viewer-provider/util");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleApp" },
  __name: "index",
  setup(__props, { expose: __expose }) {
    const {
      modals,
      openModal,
      closeModal,
      closeAllModal,
      removeModal,
      removeAllModal,
      updateModalVisible,
      updateModalProps
    } = util.useModalRenderProvider();
    const {
      dropdownRef,
      dropdownVirtualRef,
      dropdownItems,
      dropdownProps,
      openDropdown,
      removeDropdown
    } = util$1.useDropdownProvider();
    const {
      popconfirmRef,
      popconfirmVirtualRef,
      popconfirmProps,
      openPopconfirm,
      removePopconfirm
    } = util$2.usePopconfirmProvider();
    const {
      tooltipRef,
      tooltipVirtualRef,
      tooltipProps,
      showTooltip,
      removeTooltip
    } = util$3.useTooltipProvider();
    const {
      imageViewerRef,
      imageViewerProps,
      imageViewerVisible,
      opemImageViewer,
      removeImageViewer
    } = util$4.useImageViewerProvider();
    __expose({
      // 弹窗操作
      openModal,
      closeModal,
      closeAllModal,
      removeModal,
      removeAllModal,
      updateModalProps,
      // 下拉菜单操作
      dropdownRef,
      openDropdown,
      removeDropdown,
      // 气泡确认框操作
      popconfirmRef,
      openPopconfirm,
      removePopconfirm,
      // 文本提示操作
      tooltipRef,
      showTooltip,
      removeTooltip,
      // 提供图片预览操作
      imageViewerRef,
      opemImageViewer,
      removeImageViewer
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
        vue.renderSlot(_ctx.$slots, "default"),
        vue.createVNode(vue.unref(EleModalRender), {
          modals: vue.unref(modals),
          onRemoveItem: vue.unref(removeModal),
          onUpdateItemVisible: vue.unref(updateModalVisible),
          onUpdateItemProps: vue.unref(updateModalProps)
        }, null, 8, ["modals", "onRemoveItem", "onUpdateItemVisible", "onUpdateItemProps"]),
        vue.unref(dropdownVirtualRef) ? (vue.openBlock(), vue.createBlock(EleDropdown, vue.mergeProps({ key: 0 }, vue.unref(dropdownProps), {
          ref_key: "dropdownRef",
          ref: dropdownRef,
          persistent: false,
          validateEvent: false,
          componentType: "pro",
          virtualTriggering: true,
          virtualRef: vue.unref(dropdownVirtualRef),
          disabled: !vue.unref(dropdownItems).length,
          items: vue.unref(dropdownItems)
        }), null, 16, ["virtualRef", "disabled", "items"])) : vue.createCommentVNode("", true),
        vue.unref(popconfirmVirtualRef) ? (vue.openBlock(), vue.createBlock(ElePopconfirm, vue.mergeProps({
          key: 1,
          width: 200,
          persistent: false,
          placement: "top-end"
        }, vue.unref(popconfirmProps), {
          ref_key: "popconfirmRef",
          ref: popconfirmRef,
          virtualTriggering: true,
          virtualRef: vue.unref(popconfirmVirtualRef)
        }), null, 16, ["virtualRef"])) : vue.createCommentVNode("", true),
        vue.unref(tooltipVirtualRef) ? (vue.openBlock(), vue.createBlock(EleTooltip, vue.mergeProps({
          key: 2,
          persistent: false
        }, vue.unref(tooltipProps), {
          ref_key: "tooltipRef",
          ref: tooltipRef,
          virtualTriggering: true,
          virtualRef: vue.unref(tooltipVirtualRef)
        }), null, 16, ["virtualRef"])) : vue.createCommentVNode("", true),
        vue.unref(imageViewerProps) ? (vue.openBlock(), vue.createBlock(EleImageViewer, vue.mergeProps({ key: 3 }, vue.unref(imageViewerProps), {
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
