"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const FileIcon = require("../../ele-file-list/components/file-icon");
const icons$1 = require("../../ele-file-list/icons");
const _hoisted_1 = { class: "ele-chat-file-item-icon" };
const _hoisted_2 = { class: "ele-chat-file-item-body" };
const _hoisted_3 = ["title"];
const _hoisted_4 = {
  key: 0,
  class: "ele-chat-file-item-text is-exception"
};
const _hoisted_5 = {
  key: 1,
  class: "ele-chat-file-item-text"
};
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "file-card",
  props: {
    /** 附件 */
    item: {
      type: Object,
      required: true
    },
    /** 是否只读模式 */
    readonly: Boolean,
    /** 上传失败文本 */
    uploadError: String
  },
  emits: {
    /** 附件删除事件 */
    fileRemove: (_item, _e) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const handleItemDel = (e) => {
      emit("fileRemove", props.item, e);
    };
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-file-item", [
          { "is-exception": __props.item.status === "exception" },
          { "is-uploading": __props.item.status === "uploading" }
        ]])
      }, [
        vue.createElementVNode("div", _hoisted_1, [
          vue.renderSlot(_ctx.$slots, "fileIcon", { item: __props.item }, () => [
            __props.item.status === "uploading" ? (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElIcon), {
              key: 0,
              class: "is-loading ele-chat-file-item-icon-loading"
            }, {
              default: vue.withCtx(() => [
                vue.createVNode(vue.unref(icons.LoadingDotOutlined))
              ]),
              _: 1
            })) : vue.createCommentVNode("", true),
            vue.createVNode(FileIcon, {
              fileName: __props.item.name,
              isDirectory: __props.item.isDirectory,
              icons: vue.unref(icons$1.svgIcons)
            }, null, 8, ["fileName", "isDirectory", "icons"])
          ])
        ]),
        vue.createElementVNode("div", _hoisted_2, [
          vue.createElementVNode("div", {
            class: "ele-chat-file-item-name",
            title: __props.item.name
          }, vue.toDisplayString(__props.item.name), 9, _hoisted_3),
          __props.item.status === "exception" && __props.item.error !== "" ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_4, vue.toDisplayString(__props.item.error ?? __props.uploadError), 1)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_5, vue.toDisplayString(__props.item.description), 1))
        ]),
        !(__props.item.readonly ?? __props.readonly) ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 0,
          class: "ele-chat-file-item-del",
          onClick: vue.withModifiers(handleItemDel, ["stop"])
        }, [
          vue.createVNode(vue.unref(elementPlus.ElIcon), null, {
            default: vue.withCtx(() => [
              vue.createVNode(vue.unref(icons.CloseOutlined), { style: { "stroke-width": "6" } })
            ]),
            _: 1
          })
        ])) : vue.createCommentVNode("", true)
      ], 2);
    };
  }
});
module.exports = _sfc_main;
