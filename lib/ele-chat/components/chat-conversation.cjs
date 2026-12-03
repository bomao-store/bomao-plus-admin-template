"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const _hoisted_1 = {
  key: 0,
  class: "ele-chat-conversation-shrink"
};
const _hoisted_2 = ["title"];
const _hoisted_3 = {
  key: 0,
  class: "ele-chat-conversations"
};
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "ChatConversation" },
  __name: "chat-conversation",
  props: {
    /** 对话 */
    item: {
      type: Object,
      required: true
    },
    /** 对话列表选中 */
    active: [String, Number],
    /** 对话列表展开 */
    expandedKeys: Array,
    /** 下拉菜单数据 */
    dropdownItems: [Array, Function],
    /** 当前打开下拉菜单的对话值 */
    dropdownOpenKey: [String, Number]
  },
  emits: {
    /**列表项点击事件 */
    itemClick: (_item, _e) => true,
    /**列表项更多按钮点击事件 */
    itemMoreClick: (_item, _dropdownMenus, _e) => true,
    /**列表项更多按钮鼠标移入事件 */
    itemMoreMouseenter: (_item, _dropdownMenus, _e) => true,
    /** 对话列表展开折叠事件 */
    itemExpandhange: (_item, _expanded) => true
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isShrink = vue.computed(() => {
      if (props.expandedKeys == null) {
        return false;
      }
      return !(props.item.key != null && props.expandedKeys.includes(props.item.key));
    });
    const dropdownData = vue.computed(() => {
      if (typeof props.dropdownItems === "function") {
        return props.dropdownItems(props.item) || [];
      }
      return props.dropdownItems || [];
    });
    const handleItemExpandhange = (item, expanded) => {
      emit("itemExpandhange", item, expanded);
    };
    const handleItemClick = (item, e) => {
      if (!item.group && item.children != null) {
        handleItemExpandhange(item, isShrink.value);
      }
      if (item.children != null) {
        return;
      }
      emit("itemClick", item, e);
    };
    const handleItemMoreClick = (item, dropdownMenus, e) => {
      emit("itemMoreClick", item, dropdownMenus, e);
    };
    const handleItemMoreMouseenter = (item, dropdownMenus, e) => {
      emit("itemMoreMouseenter", item, dropdownMenus, e);
    };
    return (_ctx, _cache) => {
      const _component_ChatConversation = vue.resolveComponent("ChatConversation", true);
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-chat-conversation", [
          { "is-group": __props.item.group },
          { "is-parent": !__props.item.group && __props.item.children != null },
          { "is-shrink": isShrink.value },
          { "is-active": __props.item.key != null && __props.item.key === __props.active },
          { "is-dropdown-opened": __props.item.key != null && __props.item.key === __props.dropdownOpenKey }
        ]])
      }, [
        vue.createElementVNode("div", {
          class: "ele-chat-conversation-body",
          onClick: _cache[2] || (_cache[2] = (e) => handleItemClick(__props.item, e))
        }, [
          !__props.item.group && __props.item.children != null ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
            vue.createVNode(vue.unref(elementPlus.ElIcon), null, {
              default: vue.withCtx(() => [
                vue.createVNode(vue.unref(icons.ArrowDown))
              ]),
              _: 1
            })
          ])) : vue.createCommentVNode("", true),
          vue.createElementVNode("div", {
            class: "ele-chat-conversation-label",
            title: __props.item.label
          }, [
            vue.renderSlot(_ctx.$slots, "conversationItem", { item: __props.item }, () => [
              vue.createTextVNode(vue.toDisplayString(__props.item.label), 1)
            ])
          ], 8, _hoisted_2),
          dropdownData.value.length ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 1,
            class: vue.normalizeClass(["ele-chat-conversation-more", {
              "is-opened": __props.item.key != null && __props.item.key === __props.dropdownOpenKey
            }]),
            onClick: _cache[0] || (_cache[0] = vue.withModifiers(
              (e) => handleItemMoreClick(__props.item, dropdownData.value, e),
              ["stop"]
            )),
            onMouseenter: _cache[1] || (_cache[1] = (e) => handleItemMoreMouseenter(__props.item, dropdownData.value, e))
          }, [
            vue.createVNode(vue.unref(elementPlus.ElIcon), null, {
              default: vue.withCtx(() => [
                vue.createVNode(vue.unref(icons.EllipsisOutlined))
              ]),
              _: 1
            })
          ], 34)) : vue.createCommentVNode("", true)
        ]),
        __props.item.children != null ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_3, [
          (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(__props.item.children, (child) => {
            return vue.openBlock(), vue.createBlock(_component_ChatConversation, {
              key: child.key ?? child.label,
              item: child,
              active: __props.active,
              expandedKeys: __props.expandedKeys,
              dropdownItems: __props.dropdownItems,
              dropdownOpenKey: __props.dropdownOpenKey,
              onItemClick: handleItemClick,
              onItemMoreClick: handleItemMoreClick,
              onItemMoreMouseenter: handleItemMoreMouseenter,
              onItemExpandhange: handleItemExpandhange
            }, vue.createSlots({ _: 2 }, [
              vue.renderList(Object.keys(_ctx.$slots), (name) => {
                return {
                  name,
                  fn: vue.withCtx((slotProps) => [
                    vue.renderSlot(_ctx.$slots, name, vue.mergeProps({ ref_for: true }, slotProps || {}))
                  ])
                };
              })
            ]), 1032, ["item", "active", "expandedKeys", "dropdownItems", "dropdownOpenKey"]);
          }), 128))
        ])) : vue.createCommentVNode("", true)
      ], 2);
    };
  }
});
module.exports = _sfc_main;
