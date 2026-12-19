import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // На лендинге одна страница, поэтому каждый виджет и сущность используется один раз.
    // Правило «слайс нужен минимум в двух местах» тут только мешает.
    rules: { "fsd/insignificant-slice": "off" },
  },
]);
