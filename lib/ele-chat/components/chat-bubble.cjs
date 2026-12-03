"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const BubbleLoading = require("./bubble-loading");
const ChatFiles = require("./chat-files");
const ChatThink = require("./chat-think");
const _hoisted_1 = { class: "ele-chat-bubble-main" };
const _hoisted_2 = {
  key: 0,
  class: "ele-chat-bubble-avatar"
};
const _hoisted_3 = ["src"];
const _hoisted_4 = {
  key: 2,
  class: "ele-chat-bubble-body"
};
const _hoisted_5 = {
  key: 0,
  class: "ele-chat-bubble-header"
};
const _hoisted_6 = {
  key: 2,
  class: "ele-chat-bubble-edit"
};
const _hoisted_7 = { class: "ele-chat-bubble-edit-footer" };
const _hoisted_8 = {
  key: 0,
  class: "ele-chat-bubble-content-text"
};
const _hoisted_9 = {
  key: 1,
  class: "ele-chat-bubble-footer"
};
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "chat-bubble",
  props: {
    /** 消息 */
    item: {
      type: Object,
      required: true
    },
    /** 上传失败文本 */
    uploadError: String,
    /** 思考中文案 */
    thinkingText: String,
    /** 已思考文案 */
    thoughtText: String,
    /** 编辑框提示文本 */
    editPlaceholder: String,
    /** 编辑取消按钮文本 */
    editCancelText: String,
    /** 编辑确认按钮文本 */
    editConfirmText: String,
    /** 内容编辑确认按钮属性 */
    editConfirmBtnProps: Object,
    /** 内容编辑取消按钮属性 */
    editCancelBtnProps: Object,
    /** 内容编辑框属性 */
    editInputProps: Object
  },
  emits: {
    /** 气泡内容点击事件 */
    bubbleContentClick: (_item, _e) => true,
    /** 附件点击事件 */
    fileClick: (_item, _fileItem) => true,
    /** 附件删除事件 */
    fileRemove: (_item, _fileItem) => true,
    /** 编辑取消事件 */
    editCancel: (_item) => true,
    /** 编辑确认事件 */
    editConfirm: (_item, _content) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const editContent = vue.ref("");
    const inputRef = vue.ref(null);
    const isComposing = vue.ref(false);
    const handleContentClick = (e) => {
      emit("bubbleContentClick", props.item, e);
    };
    const handleFileClick = (fileItem) => {
      emit("fileClick", props.item, fileItem);
    };
    const handleFileRemove = (fileItem) => {
      emit("fileRemove", props.item, fileItem);
    };
    const handleEditCancel = () => {
      emit("editCancel", props.item);
    };
    const handleEditConfirm = () => {
      emit("editConfirm", props.item, editContent.value);
    };
    const handleInputKeydown = (e) => {
      if (!(isComposing.value || e.shiftKey) && e.key === "Enter") {
        e.preventDefault();
        handleEditConfirm();
      }
    };
    const handleCompositionStart = () => {
      isComposing.value = true;
    };
    const handleCompositionEnd = () => {
      isComposing.value = false;
    };
    vue.watch(
      () => props.item.editStatus,
      (editStatus) => {
        if (editStatus) {
          editContent.value = props.item.content ?? "";
          vue.nextTick(() => {
            inputRef.value && inputRef.value.focus();
          });
        } else {
          editContent.value = "";
        }
      }
    );
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-bubble", {
          "is-placement-end": __props.item.placement === "end",
          "is-receiving": __props.item.status === "receiving"
        }])
      }, [
        vue.renderSlot(_ctx.$slots, "itemTop", { item: __props.item }),
        __props.item.files && __props.item.files.length ? (vue.openBlock(), vue.createBlock(ChatFiles, {
          key: 0,
          files: __props.item.files,
          readonly: true,
          uploadError: __props.uploadError,
          onFileClick: handleFileClick,
          onFileRemove: handleFileRemove
        }, vue.createSlots({ _: 2 }, [
          vue.renderList(Object.keys(_ctx.$slots), (name) => {
            return {
              name,
              fn: vue.withCtx((slotProps) => [
                vue.renderSlot(_ctx.$slots, name, vue.normalizeProps(vue.guardReactiveProps(slotProps || {})))
              ])
            };
          })
        ]), 1032, ["files", "uploadError"])) : vue.createCommentVNode("", true),
        vue.createElementVNode("div", _hoisted_1, [
          __props.item.avatar != null ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2, [
            vue.renderSlot(_ctx.$slots, "itemAvatar", { item: __props.item }, () => [
              vue.createElementVNode("img", {
                src: __props.item.avatar,
                class: "ele-chat-bubble-avatar-img"
              }, null, 8, _hoisted_3)
            ])
          ])) : vue.createCommentVNode("", true),
          __props.item.avatar == null && __props.item.status === "loading" ? (vue.openBlock(), vue.createBlock(BubbleLoading, { key: 1 })) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_4, [
            vue.renderSlot(_ctx.$slots, "itemBodyTop", { item: __props.item }),
            __props.item.header != null ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_5, [
              vue.renderSlot(_ctx.$slots, "itemHeader", { item: __props.item }, () => [
                vue.createTextVNode(vue.toDisplayString(__props.item.header), 1)
              ])
            ])) : vue.createCommentVNode("", true),
            __props.item.status === "loading" ? (vue.openBlock(), vue.createBlock(BubbleLoading, { key: 1 })) : __props.item.editStatus ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_6, [
              vue.createVNode(vue.unref(elementPlus.ElInput), vue.mergeProps({
                type: "textarea",
                resize: "none",
                validateEvent: false,
                placeholder: __props.editPlaceholder
              }, __props.editInputProps || {}, {
                ref_key: "inputRef",
                ref: inputRef,
                modelValue: editContent.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => editContent.value = $event),
                class: "ele-chat-bubble-edit-input",
                onKeydown: handleInputKeydown,
                onCompositionstart: handleCompositionStart,
                onCompositionend: handleCompositionEnd
              }), null, 16, ["placeholder", "modelValue"]),
              vue.createElementVNode("div", _hoisted_7, [
                vue.createVNode(vue.unref(elementPlus.ElButton), vue.mergeProps({
                  size: "small",
                  round: true
                }, __props.editCancelBtnProps || {}, { onClick: handleEditCancel }), {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(vue.toDisplayString(__props.editCancelText), 1)
                  ]),
                  _: 1
                }, 16),
                vue.createVNode(vue.unref(elementPlus.ElButton), vue.mergeProps({
                  size: "small",
                  type: "primary",
                  round: true
                }, __props.editConfirmBtnProps || {}, { onClick: handleEditConfirm }), {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(vue.toDisplayString(__props.editConfirmText), 1)
                  ]),
                  _: 1
                }, 16)
              ])
            ])) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 3 }, [
              __props.item.content != null || __props.item.reasoning != null ? (vue.openBlock(), vue.createElementBlock("div", {
                key: 0,
                class: "ele-chat-bubble-content",
                onClick: handleContentClick
              }, [
                vue.renderSlot(_ctx.$slots, "itemThink", { item: __props.item }, () => [
                  __props.item.reasoning != null ? (vue.openBlock(), vue.createBlock(ChatThink, {
                    key: 0,
                    thinking: __props.item.status === "thinking",
                    thinkingText: __props.thinkingText,
                    thoughtText: __props.thoughtText
                  }, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(vue.toDisplayString(__props.item.reasoning), 1)
                    ]),
                    _: 1
                  }, 8, ["thinking", "thinkingText", "thoughtText"])) : vue.createCommentVNode("", true)
                ]),
                vue.renderSlot(_ctx.$slots, "itemContent", { item: __props.item }, () => [
                  __props.item.content != null ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_8, vue.toDisplayString(__props.item.content), 1)) : vue.createCommentVNode("", true)
                ])
              ])) : vue.createCommentVNode("", true),
              _ctx.$slots.itemFooter ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_9, [
                vue.renderSlot(_ctx.$slots, "itemFooter", { item: __props.item })
              ])) : vue.createCommentVNode("", true)
            ], 64)),
            vue.renderSlot(_ctx.$slots, "itemBodyBottom", { item: __props.item })
          ])),
          vue.renderSlot(_ctx.$slots, "itemExtra", { item: __props.item })
        ]),
        vue.renderSlot(_ctx.$slots, "itemBottom", { item: __props.item })
      ], 2);
    };
  }
});
module.exports = _sfc_main;
