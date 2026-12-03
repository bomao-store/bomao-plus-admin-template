"use strict";
const vue = require("vue");
const Cropper = require("cropperjs");
const util = require("../ele-pro-layout/util");
const CropperTools = require("./components/cropper-tools");
const props = require("./props");
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...{ name: "EleCropper" },
  __name: "index",
  props: props.cropperProps,
  emits: props.cropperEmits,
  setup(__props, { emit: __emit }) {
    const props2 = __props;
    const emit = __emit;
    const cropperId = vue.useId();
    const isResponsive = util.useResponsive(props2);
    const containerRef = vue.ref(null);
    let cropperInstance = null;
    let imageType = props2.imageType;
    const getCropperImage = () => {
      if (!cropperInstance) {
        return;
      }
      return cropperInstance.getCropperImage();
    };
    const getCropperSelection = () => {
      if (!cropperInstance) {
        return;
      }
      return cropperInstance.getCropperSelection();
    };
    const render = (src) => {
      if (!containerRef.value) {
        return;
      }
      const pw = props2.previewWidth;
      const aspectRatio = props2.aspectRatio ?? props2.options?.aspectRatio;
      const aspectRatioStr = aspectRatio ? ` aspect-ratio="${aspectRatio}"` : "";
      const image = new Image();
      image.src = src;
      image.crossOrigin = "anonymous";
      cropperInstance = new Cropper(image, {
        template: props2.options?.template ?? `<div class="ele-cropper-image">
  <cropper-canvas background>
    <cropper-image rotatable scalable translatable></cropper-image>
    <cropper-shade hidden></cropper-shade>
    <cropper-handle action="move" plain></cropper-handle>
    <cropper-selection id="${cropperId}"${aspectRatioStr} initial-coverage="0.8" movable resizable>
      <cropper-grid role="grid" bordered covered></cropper-grid>
      <cropper-crosshair centered></cropper-crosshair>
      <cropper-handle action="move" theme-color="rgba(0, 0, 0, 0)"></cropper-handle>
      <cropper-handle action="n-resize"></cropper-handle>
      <cropper-handle action="e-resize"></cropper-handle>
      <cropper-handle action="s-resize"></cropper-handle>
      <cropper-handle action="w-resize"></cropper-handle>
      <cropper-handle action="ne-resize"></cropper-handle>
      <cropper-handle action="nw-resize"></cropper-handle>
      <cropper-handle action="se-resize"></cropper-handle>
      <cropper-handle action="sw-resize"></cropper-handle>
    </cropper-selection>
  </cropper-canvas>
</div>
<div class="ele-cropper-previews" style="width: ${pw}px;">
  <cropper-viewer selection="#${cropperId}" class="ele-cropper-preview"></cropper-viewer>
  <cropper-viewer selection="#${cropperId}" class="ele-cropper-preview ${aspectRatio === 1 ? "is-circle" : "is-small"}"></cropper-viewer>
</div>`,
        container: containerRef.value
      });
      emit("init", cropperInstance);
    };
    const handleDone = (result) => {
      emit("done", result);
    };
    const handleAction = (action) => {
      const cropperImage = getCropperImage();
      if (!cropperImage) {
        return;
      }
      switch (action) {
        case "zoomIn":
          cropperImage.$zoom(0.1);
          break;
        case "zoomOut":
          cropperImage.$zoom(-0.1);
          break;
        case "moveLeft":
          cropperImage.$move(-10, 0);
          break;
        case "moveRight":
          cropperImage.$move(10, 0);
          break;
        case "moveUp":
          cropperImage.$move(0, -10);
          break;
        case "moveDown":
          cropperImage.$move(0, 10);
          break;
        case "rotateLeft":
          cropperImage.$rotate(-Math.PI / 4);
          break;
        case "rotateRight":
          cropperImage.$rotate(Math.PI / 4);
          break;
        case "flipX":
          cropperImage.$scale(-1, 1);
          break;
        case "flipY":
          cropperImage.$scale(1, -1);
          break;
        case "reset":
          cropperImage.$resetTransform();
          cropperImage.$center("contain");
          const cropperSelection = getCropperSelection();
          cropperSelection && cropperSelection.$reset();
          break;
        case "ok":
          handleOk();
          break;
      }
    };
    const destroy = () => {
      cropperInstance && cropperInstance.destroy();
      cropperInstance = null;
    };
    const handleUpload = ({ data, type }) => {
      if (!data) {
        return;
      }
      const cropperImage = getCropperImage();
      if (cropperImage) {
        imageType = type;
        cropperImage.src = data;
      }
    };
    const handleOk = () => {
      const cropperSelection = getCropperSelection();
      if (!cropperSelection) {
        handleDone();
        return;
      }
      cropperSelection.$toCanvas(props2.croppedOptions).then((canvas) => {
        if (props2.toBlob) {
          canvas.toBlob((blob) => {
            handleDone(blob);
          }, imageType);
        } else {
          handleDone(canvas.toDataURL(imageType));
        }
      }).catch((e) => {
        console.error(e);
      });
    };
    vue.watch(
      () => props2.imageType,
      (type) => {
        if (type) {
          imageType = type;
        }
      }
    );
    vue.watch(
      () => props2.src,
      (src) => {
        if (!src) {
          destroy();
          return;
        }
        const cropperImage = getCropperImage();
        if (!cropperImage) {
          render(src);
          return;
        }
        cropperImage.src = src;
      }
    );
    vue.onMounted(() => {
      if (props2.src) {
        render(props2.src);
      }
    });
    vue.onBeforeUnmount(() => {
      destroy();
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass(["ele-cropper", { "is-responsive": vue.unref(isResponsive) }])
      }, [
        vue.createElementVNode("div", {
          ref_key: "containerRef",
          ref: containerRef,
          class: "ele-cropper-main",
          style: vue.normalizeStyle({ height: _ctx.height })
        }, null, 4),
        vue.createVNode(CropperTools, {
          tools: _ctx.tools,
          accept: _ctx.accept,
          locale: _ctx.locale,
          tooltip: _ctx.tooltip,
          tooltipProps: _ctx.tooltipProps,
          beforeUploadClick: _ctx.beforeUploadClick,
          onAction: handleAction,
          onUpload: handleUpload
        }, null, 8, ["tools", "accept", "locale", "tooltip", "tooltipProps", "beforeUploadClick"])
      ], 2);
    };
  }
});
module.exports = _sfc_main;
