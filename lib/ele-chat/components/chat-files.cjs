"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const hook = require("../../utils/hook");
const FileCard = require("./file-card");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  __name: "chat-files",
  props: {
    /** 附件 */
    files: Array,
    /** 是否只读模式 */
    readonly: Boolean,
    /** 滚动模式 */
    overflow: String,
    /** 上传失败文本 */
    uploadError: String
  },
  emits: {
    /** 附件点击事件 */
    fileClick: (_item, _e) => true,
    /** 附件删除事件 */
    fileRemove: (_item, _e) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const filesRef = vue.ref(null);
    const enableScrollLeft = vue.ref(false);
    const enableScrollRight = vue.ref(false);
    const handleItemClick = (item, e) => {
      emit("fileClick", item, e);
    };
    const handleItemDel = (item, e) => {
      emit("fileRemove", item, e);
    };
    const handleScroll = () => {
      const filesEl = filesRef.value;
      if (!filesEl) {
        return;
      }
      if (props.overflow !== "scrollY") {
        const left = filesEl.scrollLeft || 0;
        enableScrollLeft.value = left > 1;
        const width = filesEl.scrollWidth - filesEl.clientWidth - 1;
        enableScrollRight.value = width > 1 && left < width;
        return;
      }
      const top = filesEl.scrollTop || 0;
      enableScrollLeft.value = top > 1;
      const height = filesEl.scrollHeight - filesEl.clientHeight - 1;
      enableScrollRight.value = height > 1 && top < height;
    };
    const handleScrollTop = (_e, callback) => {
      const filesEl = filesRef.value;
      if (filesEl && filesEl.scrollTop > 0) {
        const top = filesEl.scrollTop - filesEl.clientHeight + 50;
        filesEl.scrollTo({
          top: top < 0 ? 0 : top,
          behavior: "smooth"
        });
        callback && callback();
      }
    };
    const handleScrollLeft = (e, callback) => {
      if (props.overflow === "scrollY") {
        handleScrollTop(e, callback);
        return;
      }
      const filesEl = filesRef.value;
      if (filesEl && filesEl.scrollLeft > 0) {
        const left = filesEl.scrollLeft - filesEl.clientWidth + 50;
        filesEl.scrollTo({
          left: left < 0 ? 0 : left,
          behavior: "smooth"
        });
        callback && callback();
      }
    };
    const handleScrollBottom = (_e, callback) => {
      const filesEl = filesRef.value;
      if (filesEl) {
        const top = filesEl.scrollTop + filesEl.clientHeight - 50;
        filesEl.scrollTo({
          top,
          behavior: "smooth"
        });
        callback && callback();
      }
    };
    const handleScrollRight = (e, callback) => {
      if (props.overflow === "scrollY") {
        handleScrollBottom(e, callback);
        return;
      }
      const filesEl = filesRef.value;
      if (filesEl) {
        const left = filesEl.scrollLeft + filesEl.clientWidth - 50;
        filesEl.scrollTo({
          left,
          behavior: "smooth"
        });
        callback && callback();
      }
    };
    vue.watch(
      () => props.files,
      () => {
        vue.nextTick(() => {
          handleScroll();
        });
      },
      { deep: true }
    );
    const [startScrollTimer, _stopScrollTimer, scrollWaiting] = hook.useTimer(320);
    const { bindMousewheel, unbindMousewheel } = hook.useMousewheel((param) => {
      if (props.overflow === "scrollY" || scrollWaiting.value) {
        return;
      }
      const { e, direction } = param;
      const callback = () => {
        e.preventDefault();
        e.stopPropagation();
      };
      if (direction === "up") {
        if (!enableScrollLeft.value) {
          return;
        }
        startScrollTimer();
        handleScrollLeft(e, callback);
      } else {
        if (!enableScrollRight.value) {
          return;
        }
        startScrollTimer();
        handleScrollRight(e, callback);
      }
      e.preventDefault();
      e.stopPropagation();
    });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      requestAnimationFrame(() => {
        handleScroll();
      });
    }) : void 0;
    vue.onMounted(() => {
      const filesEl = filesRef.value;
      if (filesEl) {
        if (props.overflow === "scrollY") {
          handleScroll();
        } else {
          bindMousewheel(filesEl);
          observer && observer.observe(filesEl);
        }
      }
    });
    vue.onBeforeUnmount(() => {
      const filesEl = filesRef.value;
      if (filesEl) {
        unbindMousewheel(filesEl);
        observer && observer.unobserve(filesEl);
      }
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-file-wrapper", [
          { "is-ping-left": enableScrollLeft.value },
          { "is-ping-right": enableScrollRight.value },
          { "is-vertical": __props.overflow === "scrollY" }
        ]])
      }, [
        enableScrollLeft.value ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 0,
          class: "ele-chat-file-tool",
          onClick: handleScrollLeft
        }, [
          vue.createVNode(vue.unref(elementPlus.ElIcon), null, {
            default: vue.withCtx(() => [
              __props.overflow === "scrollY" ? (vue.openBlock(), vue.createBlock(vue.unref(icons.ArrowUp), { key: 0 })) : (vue.openBlock(), vue.createBlock(vue.unref(icons.ArrowLeft), { key: 1 }))
            ]),
            _: 1
          })
        ])) : vue.createCommentVNode("", true),
        vue.createElementVNode("div", {
          ref_key: "filesRef",
          ref: filesRef,
          class: "ele-chat-files",
          onScroll: handleScroll
        }, [
          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(__props.files, (item) => {
            return vue.openBlock(), vue.createBlock(FileCard, {
              key: item.key ?? item.name,
              item,
              readonly: __props.readonly,
              uploadError: __props.uploadError,
              onClick: (e) => handleItemClick(item, e),
              onFileRemove: handleItemDel
            }, vue.createSlots({ _: 2 }, [
              vue.renderList(Object.keys(_ctx.$slots), (name) => {
                return {
                  name,
                  fn: vue.withCtx((slotProps) => [
                    vue.renderSlot(_ctx.$slots, name, vue.mergeProps({ ref_for: true }, slotProps || {}))
                  ])
                };
              })
            ]), 1032, ["item", "readonly", "uploadError", "onClick"]);
          }), 128))
        ], 544),
        enableScrollRight.value ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 1,
          class: "ele-chat-file-tool",
          onClick: handleScrollRight
        }, [
          vue.createVNode(vue.unref(elementPlus.ElIcon), null, {
            default: vue.withCtx(() => [
              __props.overflow === "scrollY" ? (vue.openBlock(), vue.createBlock(vue.unref(icons.ArrowDown), { key: 0 })) : (vue.openBlock(), vue.createBlock(vue.unref(icons.ArrowRight), { key: 1 }))
            ]),
            _: 1
          })
        ])) : vue.createCommentVNode("", true)
      ], 2);
    };
  }
});
module.exports = _sfc_main;
