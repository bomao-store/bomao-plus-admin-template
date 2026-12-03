"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const vue = require("vue");
const IMAGE_VIEWER_KEY = /* @__PURE__ */ Symbol(
  "imageViewer"
);
function useImageViewerProvider() {
  const imageViewerRef = vue.ref(null);
  const imageViewerProps = vue.shallowRef();
  const imageViewerVisible = vue.ref(false);
  const opemImageViewer = (props) => {
    imageViewerProps.value = props || {};
    imageViewerVisible.value = true;
  };
  const removeImageViewer = () => {
    imageViewerProps.value = void 0;
    imageViewerVisible.value = false;
  };
  vue.provide(IMAGE_VIEWER_KEY, {
    opemImageViewer,
    removeImageViewer,
    imageViewerRef
  });
  return {
    imageViewerRef,
    imageViewerProps,
    imageViewerVisible,
    opemImageViewer,
    removeImageViewer
  };
}
function useImageViewer() {
  return vue.inject(IMAGE_VIEWER_KEY, null);
}
exports.IMAGE_VIEWER_KEY = IMAGE_VIEWER_KEY;
exports.useImageViewer = useImageViewer;
exports.useImageViewerProvider = useImageViewerProvider;
