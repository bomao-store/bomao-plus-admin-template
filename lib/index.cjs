"use strict";
Object.defineProperties(exports, { __esModule: { value: true }, [Symbol.toStringTag]: { value: "Module" } });
const installer = require("./installer");
const components = require("./components");
const coreExport = require("./core-export");
const themeUtil = require("./utils/theme-util");
const install = installer.installer.install;
Object.defineProperty(exports, "default", {
  enumerable: true,
  get: () => installer.installer
});
exports.install = install;
Object.keys(components).forEach((k) => {
  if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports, k)) Object.defineProperty(exports, k, {
    enumerable: true,
    get: () => components[k]
  });
});
Object.keys(coreExport).forEach((k) => {
  if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports, k)) Object.defineProperty(exports, k, {
    enumerable: true,
    get: () => coreExport[k]
  });
});
Object.keys(themeUtil).forEach((k) => {
  if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports, k)) Object.defineProperty(exports, k, {
    enumerable: true,
    get: () => themeUtil[k]
  });
});
