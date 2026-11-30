import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Скриншоты в «телефоне» и логотип лежат в public/ и имеют фиксированный размер.
      // Перейти на next/image, когда будут финальные изображения.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "coverage/**", "next-env.d.ts"]),
]);
