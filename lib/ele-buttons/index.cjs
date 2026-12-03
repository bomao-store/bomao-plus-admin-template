"use strict";
const vue = require("vue");
const receiver = require("../ele-config-provider/receiver");
const ItemRender = require("./components/item-render");
const props = require("./props");
function _isSlot(s) {
  return typeof s === "function" || Object.prototype.toString.call(s) === "[object Object]" && !vue.isVNode(s);
}
const index = /* @__PURE__ */ vue.defineComponent({
  name: "EleButtons",
  props: props.buttonsProps,
  emits: props.buttonsEmits,
  setup(props2, {
    emit,
    slots
  }) {
    const {
      lang
    } = receiver.useLocale("buttons", props2);
    const handleItemClick = (command, e) => {
      emit("itemClick", command, e);
    };
    const getItemSlots = (itemSlots) => {
      const slotObj = {};
      if (!itemSlots) {
        return slotObj;
      }
      Object.keys(itemSlots).forEach((key) => {
        const slot = itemSlots[key];
        if (slot) {
          if (typeof slot === "function") {
            slotObj[key] = slot;
          } else if (typeof slot === "string") {
            slotObj[key] = slots[slot];
          }
        }
      });
      return slotObj;
    };
    const renderItems = (wrapClass) => {
      return (props2.items || []).map((item, index2) => {
        let _slot;
        return vue.createVNode(ItemRender, {
          "key": item.key ?? item.command ?? item.title ?? item.preset,
          "item": item,
          "divider": index2 === 0 ? false : props2.divider,
          "type": props2.type,
          "wrapClass": wrapClass,
          "lang": lang.value,
          "onItemClick": handleItemClick
        }, _isSlot(_slot = getItemSlots(item.slots)) ? _slot : {
          default: () => [_slot]
        });
      });
    };
    return () => props2.gap != null || props2.wrap != null || props2.modalFooter ? vue.createVNode("div", {
      "class": ["ele-buttons-wrap ele-buttons", {
        "is-nowrap": props2.wrap === false,
        "is-gap": props2.gap != null,
        "is-modal-footer": props2.modalFooter
      }],
      "style": props2.gap == null || props2.gap === true ? {} : {
        gap: `${props2.gap || 0}px`
      }
    }, [renderItems(false), slots.default?.()]) : [renderItems(true), slots.default?.()];
  }
});
module.exports = index;
