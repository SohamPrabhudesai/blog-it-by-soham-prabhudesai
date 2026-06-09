import { createRequire } from "module";
import path from "path";

import { absolutePath } from "./constants.js";

const require = createRequire(import.meta.url);

const alias = {
  images: path.resolve(process.cwd(), "app/assets/images"),
  crypto: require.resolve("crypto-browserify"),
  path: require.resolve("path-browserify"),
  buffer: require.resolve("buffer"),
  stream: require.resolve("stream-browserify"),
  apis: absolutePath("src/apis"),
  common: absolutePath("src/common"),
  components: absolutePath("src/components"),
  translations: absolutePath("src/translations"),
  assets: absolutePath("../assets"),
  utils: absolutePath("src/utils"),
  commons: absolutePath("src/components/commons"),
  hooks: absolutePath("src/hooks"),
  constants: absolutePath("src/constants"),
  channels: absolutePath("src/channels"),
  src: absolutePath("src"),
};

export { alias };
