"use strict";
const vue = require("vue");
const elementPlus = require("element-plus");
const icons = require("../../icons");
const hook = require("../../utils/hook");
const EleLoading = require("../../ele-loading/index");
const util = require("../util");
const props = require("../props");
const _hoisted_1 = { class: "ele-map-view-body" };
const _hoisted_2 = ["src"];
const _hoisted_3 = { class: "ele-map-suggest-item" };
const _hoisted_4 = ["title"];
const _hoisted_5 = ["title"];
const _hoisted_6 = {
  key: 0,
  class: "ele-map-view-message"
};
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "ele-map-view-item-body" };
const _hoisted_9 = { class: "ele-map-view-item-title" };
const _hoisted_10 = {
  key: 0,
  class: "ele-map-view-item-text"
};
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 1 };
const _hoisted_13 = { key: 2 };
const _hoisted_14 = { class: "ele-map-view-item-title" };
const _hoisted_15 = {
  key: 0,
  class: "ele-map-view-item-text"
};
const _hoisted_16 = {
  key: 0,
  class: "ele-map-view-empty"
};
const _hoisted_17 = { class: "ele-map-view-extra" };
const _hoisted_18 = {
  key: 0,
  class: "ele-map-view-message"
};
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "MapView" },
  __name: "map-view",
  props: props.mapProps,
  emits: {
    mapDone: (_ins) => true,
    select: (_selected) => true,
    done: (_result) => true
  },
  setup(__props, { expose: __expose, emit: __emit }) {
    const props2 = __props;
    const emit = __emit;
    const mapRef = vue.ref(null);
    const autocompleteRef = vue.ref(null);
    const listRef = vue.ref(null);
    const mapPoiCenterIconRef = vue.ref(null);
    const loading = vue.ref(true);
    const poiLoading = vue.ref(false);
    const confirmLoading = vue.ref(false);
    const data = vue.ref([]);
    const suggestionData = vue.ref([]);
    const keywords = vue.ref("");
    const current = vue.ref(null);
    const confirmDisabled = vue.computed(() => props2.required && !current.value);
    const keywordMode = vue.computed(() => "keyword" === props2.mode);
    const poiMode = vue.computed(() => "poi" === props2.mode);
    const state = { context: vue.inject(hook.modalItemContextKey, null) };
    const getInitSelected = () => {
      if (props2.selected != null) {
        const { lng, lat } = props2.selected;
        if (lat != null && lng != null) {
          return props2.selected;
        }
      }
    };
    const isSamePOI = (poi, item) => {
      return item.lat === poi.lat && item.lng === poi.lng && item.name === poi.name && item.address === poi.address;
    };
    const addFirstPOI = (poi, list) => {
      const index = list.findIndex((d) => isSamePOI(poi, d));
      if (index == -1) {
        return [poi, ...list];
      }
      const result = [...list];
      result[index] = poi;
      return result;
    };
    const scrollToTop = () => {
      const listEl = listRef.value;
      if (listEl) {
        listEl.scrollTop = 0;
      }
    };
    const scrollToActive = () => {
      const listEl = listRef.value;
      if (listEl) {
        const el = listEl.querySelector(".ele-map-view-item.is-active");
        if (el) {
          if (typeof el["scrollIntoViewIfNeeded"] === "function") {
            el.scrollIntoViewIfNeeded(true);
          } else {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }
    };
    const setSelected = (item, trigger) => {
      if (current.value !== item) {
        current.value = item;
        if (trigger) {
          emit("select", current.value);
        }
      }
    };
    const searchNearBy = async (lng, lat) => {
      const mapPluginIns = state.mapPluginIns;
      if (!mapPluginIns || lng == null || lat == null) {
        return [];
      }
      const data2 = await mapPluginIns.searchNearBy({
        lng,
        lat,
        poiKeywords: props2.poiKeywords,
        poiRadius: props2.poiRadius,
        poiType: props2.poiType
      });
      return data2;
    };
    const searchPOI = (lng, lat) => {
      loading.value = true;
      poiLoading.value = true;
      searchNearBy(lng, lat).then((result) => {
        poiLoading.value = false;
        loading.value = false;
        if (!state.selectedSuggestion) {
          data.value = result;
          setSelected(null, true);
          scrollToTop();
          return;
        }
        data.value = addFirstPOI(state.selectedSuggestion, result);
        setSelected(state.selectedSuggestion, true);
        state.selectedSuggestion = null;
        vue.nextTick(() => {
        });
      }).catch((e) => {
        console.error(e);
        poiLoading.value = false;
        loading.value = false;
        const selectedSuggestion = state.selectedSuggestion;
        data.value = selectedSuggestion ? [selectedSuggestion] : [];
        setSelected(selectedSuggestion ? selectedSuggestion : null, true);
      });
    };
    const bounceIcon = () => {
      const iconEl = mapPoiCenterIconRef.value;
      if (iconEl) {
        iconEl.animate(
          [
            { transform: "translateY(0)" },
            { transform: "translateY(-20px)" },
            { transform: "translateY(0)" }
          ],
          { duration: 600 }
        );
      }
    };
    const destroyAll = () => {
      if (state.mapPluginIns) {
        state.mapPluginIns.destroyMap();
        state.mapPluginIns = null;
      }
      state.lastSuggestion = "";
      state.selectedSuggestion = null;
      state.isItemClickMove = false;
      data.value = [];
      suggestionData.value = [];
      keywords.value = "";
      setSelected(null);
    };
    const renderMap = () => {
      destroyAll();
      if (!props2.mapPlugin || !mapRef.value) {
        return;
      }
      const initSel = getInitSelected();
      const selCenter = initSel ? [initSel.lng, initSel.lat] : void 0;
      state.mapPluginIns = new props2.mapPlugin();
      state.mapPluginIns.renderMap(mapRef.value, {
        mapKey: props2.mapKey,
        mapVersion: props2.mapVersion,
        zoom: initSel == null ? props2.zoom : props2.selectedZoom,
        center: selCenter || props2.center,
        mapStyle: props2.mapStyle,
        darkMode: props2.darkMode,
        suggestionCity: props2.suggestionCity,
        poiType: props2.poiType,
        poiLimit: props2.poiLimit,
        markerSrc: props2.markerSrc,
        onComplete: () => {
          const mapPluginIns = state.mapPluginIns;
          if (!mapPluginIns) {
            return;
          }
          if (initSel != null) {
            setSelected(initSel);
            if (!poiMode.value) {
              mapPluginIns.showCenterMarker(initSel.lng, initSel.lat);
            }
          }
          if (poiMode.value || keywordMode.value) {
            state.selectedSuggestion = initSel;
            mapPluginIns.getMapCenter().then(({ lng, lat }) => {
              searchPOI(lng, lat);
            }).catch((e) => {
              console.error(e);
            });
            return;
          }
          loading.value = false;
        },
        onMoveend: () => {
          if (state.isItemClickMove || !poiMode.value || !state.mapPluginIns) {
            state.isItemClickMove = false;
            return;
          }
          bounceIcon();
          state.mapPluginIns.getMapCenter().then(({ lng, lat }) => {
            searchPOI(lng, lat);
          }).catch((e) => {
            console.error(e);
          });
        },
        onDragend: () => {
          if (!poiMode.value || !state.mapPluginIns) {
            return;
          }
          bounceIcon();
          state.mapPluginIns.getMapCenter().then(({ lng, lat }) => {
            searchPOI(lng, lat);
          }).catch((e) => {
            console.error(e);
          });
        },
        onClick: (e) => {
          if (poiMode.value || keywordMode.value) {
            return;
          }
          if (e.lnglat == null || typeof e.lnglat !== "object" || !state.mapPluginIns) {
            console.error(e);
            return;
          }
          const { lng, lat } = e.lnglat;
          setSelected(
            {
              name: "",
              address: "",
              lat,
              lng,
              key: [lat, lng].join(),
              location: { lat, lng }
            },
            true
          );
          state.mapPluginIns.setMapCenter(lng, lat, props2.selectedZoom);
          state.mapPluginIns.showCenterMarker(lng, lat);
        },
        onRendered: (mapIns) => {
          emit("mapDone", mapIns);
        },
        onResizeend: () => {
          if (current.value && poiMode.value && state.mapPluginIns) {
            const { lng, lat } = current.value;
            state.mapPluginIns.setMapCenter(lng, lat);
          }
        },
        onZoomend: () => {
          if (current.value && poiMode.value && state.mapPluginIns) {
            const { lng, lat } = current.value;
            state.mapPluginIns.setMapCenter(lng, lat);
          }
        }
      });
    };
    const getMapIns = () => {
      if (state.mapPluginIns) {
        return state.mapPluginIns.getMapInstance();
      }
    };
    const checkResize = () => {
      state.mapPluginIns?.checkResize && state.mapPluginIns.checkResize();
    };
    const showInitSelected = () => {
      const selected = getInitSelected();
      if (selected == null) {
        return;
      }
      setSelected(selected);
      const { lng, lat } = selected;
      state.isItemClickMove = true;
      if (state.mapPluginIns) {
        state.mapPluginIns.setMapCenter(lng, lat, props2.selectedZoom);
        if (!poiMode.value) {
          state.mapPluginIns.showCenterMarker(lng, lat);
        }
      }
      if ((keywordMode.value || poiMode.value) && !data.value.includes(selected)) {
        data.value = addFirstPOI(selected, data.value);
      }
      vue.nextTick(() => {
        scrollToActive();
      });
    };
    const handleSearch = (keyword, callback) => {
      if (!keyword || state.lastSuggestion === keyword || !state.mapPluginIns) {
        callback && callback(suggestionData.value);
        return;
      }
      state.lastSuggestion = keyword;
      if (keywordMode.value) {
        poiLoading.value = true;
      }
      state.mapPluginIns.searchKeyword(keyword).then((result) => {
        if (keywordMode.value) {
          data.value = result;
          poiLoading.value = false;
          setSelected(null, true);
          state.mapPluginIns && state.mapPluginIns.removeCenterMarker();
          scrollToTop();
          return;
        }
        suggestionData.value = result;
        callback && callback(suggestionData.value);
      }).catch((e) => {
        console.error(e);
        poiLoading.value = false;
        callback && callback(suggestionData.value);
      });
    };
    const handleSearchSelect = (item) => {
      autocompleteRef.value && autocompleteRef.value.blur();
      if (!item) {
        return;
      }
      const { lng, lat } = item;
      if (lng == null || lat == null) {
        return;
      }
      if (!poiMode.value) {
        if (state.mapPluginIns) {
          state.mapPluginIns.showCenterMarker(lng, lat);
          state.mapPluginIns.setMapCenter(lng, lat, props2.selectedZoom);
        }
        setSelected(item, true);
        return;
      }
      loading.value = true;
      state.selectedSuggestion = item;
      state.isItemClickMove = true;
      state.mapPluginIns && state.mapPluginIns.setMapCenter(lng, lat, props2.selectedZoom);
      bounceIcon();
      searchPOI(lng, lat);
    };
    const handleItemClick = (item) => {
      state.isItemClickMove = true;
      setSelected(item, true);
      if (!state.mapPluginIns) {
        return;
      }
      const { lng, lat } = item;
      state.mapPluginIns.setMapCenter(lng, lat, props2.selectedZoom);
      if (poiMode.value) {
        bounceIcon();
        return;
      }
      state.mapPluginIns.showCenterMarker(lng, lat);
    };
    const handleConfirm = () => {
      if (!state.mapPluginIns || !state.context?.label) {
        return;
      }
      if (!current.value) {
        confirmLoading.value = true;
        state.mapPluginIns.getMapCenter(props2.returnRegions).then((result) => {
          confirmLoading.value = false;
          emit("done", result);
        }).catch((e) => {
          console.error(e);
          confirmLoading.value = false;
          emit("done", {});
        });
        return;
      }
      if (!props2.returnRegions || !util.isNullCity(current.value.city)) {
        emit("done", current.value);
        return;
      }
      confirmLoading.value = true;
      state.isItemClickMove = true;
      state.mapPluginIns.setMapCenter(current.value.lng, current.value.lat);
      state.mapPluginIns.getMapCenter(true).then(({ city }) => {
        confirmLoading.value = false;
        emit("done", { ...current.value || {}, city });
      }).catch((e) => {
        console.error(e);
        confirmLoading.value = false;
        emit("done", current.value || {});
      });
    };
    vue.watch(
      () => props2.selected,
      () => {
        showInitSelected();
      }
    );
    vue.watch(
      () => props2.darkMode,
      (darkMode) => {
        if (!props2.mapStyle) {
          state.mapPluginIns && state.mapPluginIns.setMapStyle(darkMode);
        }
      }
    );
    vue.watch(
      () => props2.mapStyle,
      (mapStyle) => {
        if (mapStyle) {
          state.mapPluginIns && state.mapPluginIns.setMapStyle(mapStyle);
        }
      }
    );
    vue.watch(
      () => props2.mode,
      (mode) => {
        keywords.value = "";
        suggestionData.value = [];
        state.selectedSuggestion = null;
        state.lastSuggestion = "";
        state.mapPluginIns && state.mapPluginIns.removeCenterMarker();
        if (mode !== "poi" && current.value && state.mapPluginIns) {
          const { lng, lat } = current.value;
          state.mapPluginIns.showCenterMarker(lng, lat);
        }
        if (!data.value.length && (mode === "poi" || mode === "keyword")) {
          if (current.value) {
            const { lng, lat } = current.value;
            searchPOI(lng, lat);
          } else if (state.mapPluginIns) {
            state.mapPluginIns.getMapCenter().then((centerPoint) => {
              const { lng, lat } = centerPoint || {};
              searchPOI(lng, lat);
            }).catch((e) => {
              console.error(e);
            });
          }
        }
      }
    );
    vue.watch([() => props2.mapKey, () => props2.mapPlugin], () => {
      destroyAll();
      renderMap();
    });
    vue.onMounted(() => {
      renderMap();
    });
    vue.onBeforeUnmount(() => {
      destroyAll();
    });
    __expose({
      autocompleteRef,
      getMapIns,
      showInitSelected,
      checkResize
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createBlock(EleLoading, {
        loading: loading.value,
        class: vue.normalizeClass(["ele-map-view", { "is-poi-mode": poiMode.value }]),
        style: vue.normalizeStyle({ height: _ctx.height })
      }, {
        default: vue.withCtx(() => [
          vue.createElementVNode("div", _hoisted_1, [
            vue.createElementVNode("div", {
              ref_key: "mapRef",
              ref: mapRef,
              style: { height: "100%", width: "100%" }
            }, null, 512),
            poiMode.value ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
              vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "ele-map-view-icon-plus" }, {
                default: vue.withCtx(() => [
                  vue.createVNode(vue.unref(icons.PlusOutlined))
                ]),
                _: 1
              }),
              vue.createElementVNode("img", {
                ref_key: "mapPoiCenterIconRef",
                ref: mapPoiCenterIconRef,
                src: _ctx.markerSrc ?? vue.unref(util.defaultMarkerSrc),
                class: "ele-map-view-body-icon"
              }, null, 8, _hoisted_2)
            ], 64)) : vue.createCommentVNode("", true),
            _ctx.filterable && !keywordMode.value ? (vue.openBlock(), vue.createElementBlock("div", {
              key: 1,
              class: "ele-map-view-search",
              style: vue.normalizeStyle(_ctx.searchStyle)
            }, [
              vue.createVNode(vue.unref(elementPlus.ElAutocomplete), {
                ref_key: "autocompleteRef",
                ref: autocompleteRef,
                valueKey: "name",
                clearable: true,
                modelValue: keywords.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keywords.value = $event),
                placeholder: _ctx.searchPlaceholder,
                popperClass: "ele-map-suggest-popper",
                fetchSuggestions: handleSearch,
                onSelect: handleSearchSelect
              }, {
                prefix: vue.withCtx(() => [
                  vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "el-input__icon" }, {
                    default: vue.withCtx(() => [
                      vue.createVNode(vue.unref(icons.SearchOutlined))
                    ]),
                    _: 1
                  })
                ]),
                default: vue.withCtx(({ item }) => [
                  vue.createElementVNode("div", _hoisted_3, [
                    vue.createElementVNode("div", {
                      class: "ele-map-suggest-title",
                      title: item.name
                    }, vue.toDisplayString(item.name), 9, _hoisted_4),
                    vue.createElementVNode("div", {
                      class: "ele-map-suggest-text",
                      title: item.district
                    }, vue.toDisplayString(item.district), 9, _hoisted_5)
                  ])
                ]),
                _: 1
              }, 8, ["modelValue", "placeholder"])
            ], 4)) : vue.createCommentVNode("", true),
            !poiMode.value && !keywordMode.value ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 2 }, [
              confirmDisabled.value && _ctx.clickMessage ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_6, vue.toDisplayString(_ctx.clickMessage), 1)) : (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElButton), {
                key: 1,
                type: "primary",
                loading: confirmLoading.value,
                disabled: confirmDisabled.value,
                class: "ele-map-view-btn-ok",
                onClick: handleConfirm
              }, {
                default: vue.withCtx(() => [
                  vue.createTextVNode(vue.toDisplayString(_ctx.okText), 1)
                ]),
                _: 1
              }, 8, ["loading", "disabled"]))
            ], 64)) : vue.createCommentVNode("", true)
          ]),
          keywordMode.value || poiMode.value ? (vue.openBlock(), vue.createBlock(EleLoading, {
            key: 0,
            loading: poiLoading.value,
            style: vue.normalizeStyle(_ctx.sideStyle),
            class: "ele-map-view-side"
          }, {
            default: vue.withCtx(() => [
              keywordMode.value ? (vue.openBlock(), vue.createElementBlock("div", {
                key: 0,
                class: "ele-map-view-search",
                style: vue.normalizeStyle(_ctx.searchStyle)
              }, [
                vue.createVNode(vue.unref(elementPlus.ElInput), {
                  clearable: true,
                  modelValue: keywords.value,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => keywords.value = $event),
                  prefixIcon: vue.unref(icons.SearchOutlined),
                  placeholder: _ctx.searchPlaceholder,
                  validateEvent: false,
                  onChange: handleSearch
                }, null, 8, ["modelValue", "prefixIcon", "placeholder"])
              ], 4)) : vue.createCommentVNode("", true),
              vue.createElementVNode("div", {
                ref_key: "listRef",
                ref: listRef,
                class: "ele-map-view-list"
              }, [
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(data.value, (item) => {
                  return vue.openBlock(), vue.createElementBlock("div", {
                    key: item.key,
                    class: vue.normalizeClass(["ele-map-view-item", { "is-active": item === current.value }]),
                    onClick: ($event) => handleItemClick(item)
                  }, [
                    vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "ele-map-view-item-icon" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(vue.unref(icons.EnvironmentOutlined))
                      ]),
                      _: 1
                    }),
                    vue.createElementVNode("div", _hoisted_8, [
                      !item.name && !item.address ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
                        vue.createElementVNode("div", _hoisted_9, [
                          vue.createElementVNode("span", null, vue.toDisplayString(item.lng), 1),
                          _cache[2] || (_cache[2] = vue.createElementVNode("span", null, ",", -1)),
                          vue.createElementVNode("span", null, vue.toDisplayString(item.lat), 1)
                        ]),
                        item.city && (item.city.province || item.city.city || item.city.district) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_10, [
                          item.city.province ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_11, vue.toDisplayString(item.city.province), 1)) : vue.createCommentVNode("", true),
                          item.city.city ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_12, vue.toDisplayString(item.city.city), 1)) : vue.createCommentVNode("", true),
                          item.city.district ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_13, vue.toDisplayString(item.city.district), 1)) : vue.createCommentVNode("", true)
                        ])) : vue.createCommentVNode("", true)
                      ], 64)) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
                        vue.createElementVNode("div", _hoisted_14, vue.toDisplayString(item.name), 1),
                        item.address ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_15, vue.toDisplayString(item.address), 1)) : vue.createCommentVNode("", true)
                      ], 64))
                    ]),
                    vue.createVNode(vue.unref(elementPlus.ElIcon), { class: "ele-map-view-item-radio" }, {
                      default: vue.withCtx(() => [
                        vue.createVNode(vue.unref(icons.CheckCircleOutlined))
                      ]),
                      _: 1
                    })
                  ], 10, _hoisted_7);
                }), 128)),
                !data.value || !data.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_16, [
                  vue.createVNode(vue.unref(elementPlus.ElEmpty), vue.mergeProps({ imageSize: 80 }, _ctx.emptyProps || {}), null, 16)
                ])) : vue.createCommentVNode("", true)
              ], 512),
              vue.createElementVNode("div", _hoisted_17, [
                confirmDisabled.value && _ctx.message ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_18, vue.toDisplayString(_ctx.message), 1)) : (vue.openBlock(), vue.createBlock(vue.unref(elementPlus.ElButton), {
                  key: 1,
                  type: "primary",
                  loading: confirmLoading.value,
                  disabled: confirmDisabled.value,
                  class: "ele-map-view-btn-ok",
                  onClick: handleConfirm
                }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(vue.toDisplayString(_ctx.okText), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]))
              ])
            ]),
            _: 1
          }, 8, ["loading", "style"])) : vue.createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["loading", "class", "style"]);
    };
  }
});
module.exports = _sfc_main;
