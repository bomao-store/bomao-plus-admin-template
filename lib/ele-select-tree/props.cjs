"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const elementPlus = require("element-plus");
const selectTreeProps = {
  ...elementPlus.selectProps,
  ...elementPlus.treeProps,
  /** 数据 */
  data: [Array, Function]
};
const selectTreeEmits = {
  "update:modelValue": (_value) => true
};
exports.selectTreeEmits = selectTreeEmits;
exports.selectTreeProps = selectTreeProps;
