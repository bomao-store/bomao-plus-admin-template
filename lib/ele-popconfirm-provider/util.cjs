"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const vue = require("vue");
const POPCONFIRM_KEY = /* @__PURE__ */ Symbol(
  "popconfirm"
);
function usePopconfirmProvider() {
  const popconfirmRef = vue.ref(null);
  const popconfirmVirtualRef = vue.shallowRef();
  const popconfirmProps = vue.shallowRef({});
  const openPopconfirm = (triggerEl, props) => {
    if (triggerEl == null) {
      return;
    }
    if (popconfirmVirtualRef.value === triggerEl) {
      popconfirmProps.value = props || {};
      return;
    }
    popconfirmRef.value && popconfirmRef.value.hidePopper();
    vue.nextTick(() => {
      popconfirmProps.value = props || {};
      popconfirmVirtualRef.value = triggerEl;
      if (!popconfirmProps.value.disabled) {
        vue.nextTick(() => {
          if (popconfirmRef.value) {
            vue.unref(popconfirmRef.value.tooltipRef)?.handleOpen?.();
          }
        });
      }
    });
  };
  const removePopconfirm = (triggerEl) => {
    if (!triggerEl || popconfirmVirtualRef.value === triggerEl) {
      popconfirmRef.value && popconfirmRef.value.hidePopper();
      popconfirmVirtualRef.value = void 0;
    }
  };
  vue.provide(POPCONFIRM_KEY, {
    openPopconfirm,
    removePopconfirm,
    popconfirmRef
  });
  return {
    popconfirmRef,
    popconfirmVirtualRef,
    popconfirmProps,
    openPopconfirm,
    removePopconfirm
  };
}
function usePopconfirm() {
  return vue.inject(POPCONFIRM_KEY, null);
}
exports.POPCONFIRM_KEY = POPCONFIRM_KEY;
exports.usePopconfirm = usePopconfirm;
exports.usePopconfirmProvider = usePopconfirmProvider;
