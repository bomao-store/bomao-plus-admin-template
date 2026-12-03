"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const common = require("../../utils/common");
const ChatFiles = require("./chat-files");
const InputTool = require("./input-tool");
const _hoisted_1 = { class: "ele-chat-input" };
const _hoisted_2 = ["placeholder"];
const _hoisted_3 = { class: "ele-chat-input-hidden" };
const _hoisted_4 = { class: "ele-chat-input-tools" };
const _hoisted_5 = { class: "ele-chat-input-tools-left" };
const _hoisted_6 = { class: "ele-chat-input-tools-right" };
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "chat-input",
  props: {
    /** 输入框文本 */
    modelValue: String,
    /** 发送按钮属性 */
    sendBtnProps: {
      type: [Object, Boolean],
      default: () => null
    },
    /** 上传按钮属性 */
    uploadBtnProps: {
      type: [Object, Boolean],
      default: () => null
    },
    /** 附件 */
    files: Array,
    /** 输入框提示文本 */
    placeholder: String,
    /** 上传组件属性 */
    uploadProps: Object,
    /** 上传按钮提示文本 */
    uploadTip: String,
    /** 上传失败提示文本 */
    uploadError: String
  },
  emits: {
    /** 更新输入框文本 */
    "update:modelValue": (_value) => true,
    /** 输入事件 */
    input: (_e) => true,
    /** 获取焦点事件 */
    focus: (_e) => true,
    /** 失去焦点事件 */
    blur: (_e) => true,
    /** 回车发送事件 */
    send: (_content) => true,
    /** 发送按钮点击事件 */
    sendBtnClick: (_e) => true,
    /** 附件点击事件 */
    fileClick: (_item) => true,
    /** 附件删除事件 */
    fileRemove: (_item) => true,
    /** 附件上传事件 */
    fileUpload: (_item) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const content = vue.ref(props.modelValue ?? "");
    const hidden = vue.computed(() => `${content.value ?? ""}​`);
    const isFocused = vue.ref(false);
    const isComposing = vue.ref(false);
    const handleSendBtnClick = (e) => {
      emit("sendBtnClick", e);
    };
    const handleInput = (e) => {
      emit("input", e);
    };
    const handleFocus = (e) => {
      isFocused.value = true;
      emit("focus", e);
    };
    const handleBlur = (e) => {
      isFocused.value = false;
      emit("blur", e);
    };
    const handleEnter = (e) => {
      if (isComposing.value || e.shiftKey) {
        return;
      }
      e.preventDefault();
      emit("send", content.value);
    };
    const handleCompositionStart = () => {
      isComposing.value = true;
    };
    const handleCompositionEnd = () => {
      isComposing.value = false;
    };
    const handleFileClick = (item) => {
      emit("fileClick", item);
    };
    const handleFileRemove = (item) => {
      emit("fileRemove", item);
    };
    const handleFileUpload = (file) => {
      const { name, size } = file;
      const key = `ele${common.uuid(16, 10)}${String(Date.now())}`;
      const suffixIndex = name.lastIndexOf(".");
      const suffix = suffixIndex === -1 ? "" : name.substring(suffixIndex + 1);
      const item = {
        key,
        name,
        description: `${suffix}  ${common.formatFileSize(size)[0]}`,
        file
      };
      emit("fileUpload", item);
      return false;
    };
    vue.watch(
      () => props.modelValue,
      (val) => {
        const text = val ?? "";
        if ((content.value ?? "") !== text) {
          content.value = text;
        }
      }
    );
    vue.watch(content, (val) => {
      const text = val ?? "";
      if ((props.modelValue ?? "") !== text) {
        emit("update:modelValue", text);
      }
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-input-wrapper", { "is-focused": isFocused.value }])
      }, [
        vue.renderSlot(_ctx.$slots, "inputTop"),
        __props.files && __props.files.length ? (vue.openBlock(), vue.createBlock(ChatFiles, {
          key: 0,
          files: __props.files,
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
          vue.withDirectives(vue.createElementVNode("textarea", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => content.value = $event),
            class: "ele-chat-textarea",
            placeholder: __props.placeholder,
            onInput: handleInput,
            onFocus: handleFocus,
            onBlur: handleBlur,
            onKeydown: vue.withKeys(handleEnter, ["enter"]),
            onCompositionstart: handleCompositionStart,
            onCompositionend: handleCompositionEnd
          }, null, 40, _hoisted_2), [
            [vue.vModelText, content.value]
          ]),
          vue.createElementVNode("div", _hoisted_3, vue.toDisplayString(hidden.value), 1)
        ]),
        vue.createElementVNode("div", _hoisted_4, [
          vue.createElementVNode("div", _hoisted_5, [
            vue.renderSlot(_ctx.$slots, "inputLeftTools")
          ]),
          vue.createElementVNode("div", _hoisted_6, [
            vue.renderSlot(_ctx.$slots, "inputRightTools"),
            __props.uploadBtnProps !== false ? (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElUpload), vue.mergeProps({
              key: 0,
              action: "",
              drag: false,
              multiple: true,
              showFileList: false,
              beforeUpload: handleFileUpload,
              class: "ele-chat-input-tool-upload"
            }, __props.uploadProps || {}), {
              default: vue.withCtx(() => [
                vue.createVNode(InputTool, vue.mergeProps({
                  icon: vue.unref(icons.PaperClipOutlined),
                  label: __props.uploadTip
                }, (__props.uploadBtnProps === true ? void 0 : __props.uploadBtnProps) || {}), null, 16, ["icon", "label"])
              ]),
              _: 1
            }, 16)) : vue.createCommentVNode("", true),
            __props.sendBtnProps !== false ? (vue.openBlock(), vue.createBlock(InputTool, vue.mergeProps({
              key: 1,
              icon: vue.unref(icons.SendFilled),
              type: "primary",
              class: "ele-chat-input-tool-send"
            }, (__props.sendBtnProps === true ? void 0 : __props.sendBtnProps) || {}, { onClick: handleSendBtnClick }), null, 16, ["icon"])) : vue.createCommentVNode("", true)
          ])
        ]),
        vue.renderSlot(_ctx.$slots, "inputBottom")
      ], 2);
    };
  }
});
module.exports = _sfc_main;
