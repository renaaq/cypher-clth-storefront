import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    // La carpeta alterna de build (NEXT_DIST_DIR), que existe para no pisar la .next de
    // un `next dev` corriendo al lado. Es salida de compilación igual que .next.
    ".next-build/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Herramientas vendorizadas, no código del proyecto: el skill de Impeccable trae
    // bundles minificados que ensuciaban el lint con ~94 advertencias ajenas.
    ".claude/**",
  ]),
]);

export default eslintConfig;
