"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const VueDraggable = require("vuedraggable");
const props = require("./props");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleSortableRow" },
  __name: "index",
  props: props.sortableRowProps,
  emits: props.sortableRowEmits,
  setup(__props, { emit: __emit }) {
    const props2 = __props;
    const emit = __emit;
    const handleUpdateModelValue = (data) => {
      emit("update:modelValue", data);
    };
    const ns = elementPlus.useNamespace("row");
    const gutter = vue.computed(() => props2.rowProps?.gutter ?? 0);
    const rowStyle = vue.computed(() => {
      const styles = {};
      if (!props2.rowProps?.gutter) {
        return styles;
      }
      styles.marginRight = styles.marginLeft = `-${props2.rowProps.gutter / 2}px`;
      return styles;
    });
    const rowClass = vue.computed(() => [
      ns.b(),
      ns.is(
        `justify-${props2.rowProps?.justify ?? "start"}`,
        (props2.rowProps?.justify ?? "start") !== "start"
      ),
      ns.is(`align-${props2.rowProps?.align}`, !!props2.rowProps?.align)
    ]);
    vue.provide(elementPlus.rowContextKey, { gutter });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createBlock(vue.unref(VueDraggable), vue.mergeProps({
        itemKey: "key",
        animation: 150,
        modelValue: _ctx.modelValue,
        setData: () => void 0,
        tag: _ctx.rowProps?.tag ?? "div",
        class: rowClass.value,
        style: rowStyle.value
      }, _ctx.draggableProps || {}, { "onUpdate:modelValue": handleUpdateModelValue }), vue.createSlots({
        item: vue.withCtx(({ element }) => [
          (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElCol), vue.mergeProps({
            key: element.key
          }, element.colProps || {}), {
            default: vue.withCtx(() => [
              vue.renderSlot(_ctx.$slots, "item", { item: element })
            ]),
            _: 2
          }, 1040))
        ]),
        _: 2
      }, [
        _ctx.$slots.footer ? {
          name: "footer",
          fn: vue.withCtx(() => [
            vue.renderSlot(_ctx.$slots, "footer")
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "tag", "class", "style"]);
    };
  }
});
module.exports = _sfc_main;
