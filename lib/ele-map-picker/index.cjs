"use strict";
const vue = require("vue");
const common = require("../utils/common");
const receiver = require("../ele-config-provider/receiver");
const util = require("../ele-pro-layout/util");
const EleModal = require("../ele-modal/index");
const MapView = require("./components/map-view");
const amapPlugin = require("./amap-plugin");
const props = require("./props");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleMapPicker" },
  __name: "index",
  props: props.mapPickerProps,
  emits: props.mapPickerEmits,
  setup(__props, { expose: __expose, emit: __emit }) {
    const props$1 = __props;
    const emit = __emit;
    const { lang, globalConfig } = receiver.useLocale("map", props$1);
    const isResponsive = util.useResponsive(props$1);
    const isOpened = vue.ref(false);
    const mapRef = vue.ref(null);
    const mapPluginImpl = vue.computed(() => {
      return props$1.mapPlugin || globalConfig.mapPlugin || amapPlugin.AMapPlugin;
    });
    const aMapKey = vue.computed(() => {
      return props$1.mapKey || globalConfig.mapKey;
    });
    const updateModelValue = (visible) => {
      emit("update:modelValue", visible);
    };
    const handleMapDone = (ins) => {
      emit("mapDone", ins);
    };
    const handleDone = (result) => {
      emit("done", result);
    };
    const handleOpened = () => {
      isOpened.value = true;
      if (mapRef.value) {
        mapRef.value.checkResize();
        mapRef.value.showInitSelected();
      }
    };
    const handleClosed = () => {
      if (props$1.modalProps?.destroyOnClose) {
        isOpened.value = false;
      }
    };
    const handleResized = common.debounce(() => {
      vue.nextTick(() => {
        mapRef.value && mapRef.value.checkResize();
      });
    }, 350);
    const handleFullscreenChange = () => {
      vue.nextTick(() => {
        mapRef.value && mapRef.value.checkResize();
      });
    };
    __expose({
      mapRef
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createBlock(EleModal, vue.mergeProps({
        width: "740px",
        title: vue.unref(lang).title
      }, _ctx.modalProps || {}, {
        modelValue: _ctx.modelValue,
        class: ["ele-map-picker", { "is-responsive": vue.unref(isResponsive) }],
        "onUpdate:modelValue": updateModelValue,
        onOpened: handleOpened,
        onClosed: handleClosed,
        onResized: vue.unref(handleResized),
        "onUpdate:fullscreen": handleFullscreenChange
      }), vue.createSlots({
        default: vue.withCtx(() => [
          isOpened.value ? (vue.openBlock(), vue.createBlock(MapView, vue.mergeProps({ key: 0 }, vue.unref(common.pick)(_ctx.$props, vue.unref(props.mapPropKeys)), {
            ref_key: "mapRef",
            ref: mapRef,
            message: vue.unref(lang).message,
            clickMessage: vue.unref(lang).clickMessage,
            searchPlaceholder: vue.unref(lang).placeholder,
            okText: vue.unref(lang).ok,
            mapKey: aMapKey.value,
            mode: _ctx.keywordMode ? "keyword" : _ctx.mode,
            mapPlugin: mapPluginImpl.value,
            onMapDone: handleMapDone,
            onDone: handleDone
          }), null, 16, ["message", "clickMessage", "searchPlaceholder", "okText", "mapKey", "mode", "mapPlugin"])) : vue.createCommentVNode("", true)
        ]),
        _: 2
      }, [
        vue.renderList(Object.keys(_ctx.$slots).filter((k) => "default" !== k), (name) => {
          return {
            name,
            fn: vue.withCtx((slotProps) => [
              vue.renderSlot(_ctx.$slots, name, vue.normalizeProps(vue.guardReactiveProps(slotProps || {})))
            ])
          };
        })
      ]), 1040, ["title", "modelValue", "class", "onResized"]);
    };
  }
});
module.exports = _sfc_main;
