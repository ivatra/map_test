import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import importX from "eslint-plugin-import-x";
import unusedImports from "eslint-plugin-unused-imports";
import vue from "eslint-plugin-vue";
import globals from "globals";
import tseslint from "typescript-eslint";
import vueParser from "vue-eslint-parser";

const sharedRules = {
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/consistent-type-imports": [
    "warn",
    { prefer: "type-imports", fixStyle: "inline-type-imports" },
  ],
  "unused-imports/no-unused-imports": "error",
  "padding-line-between-statements": [
    "warn",
    { blankLine: "always", prev: "*", next: "return" },
    { blankLine: "always", prev: "import", next: "*" },
    { blankLine: "any", prev: "import", next: "import" },
    { blankLine: "always", prev: "*", next: ["const", "let", "var"] },
    { blankLine: "always", prev: ["const", "let", "var"], next: "*" },
    {
      blankLine: "any",
      prev: ["const", "let", "var"],
      next: ["const", "let", "var"],
    },
  ],
  "import-x/order": [
    "warn",
    {
      "newlines-between": "always",
      alphabetize: { order: "asc", caseInsensitive: true },
      groups: [
        ["builtin", "external"],
        ["internal"],
        ["parent", "sibling", "index"],
      ],
    },
  ],
  "max-lines": ["warn", { max: 200 }],
  "no-trailing-spaces": "warn",
  "eol-last": ["warn", "always"],
  "spaced-comment": ["warn", "always", { markers: ["/"] }],
  "@typescript-eslint/no-floating-promises": "error",
};

export default tseslint.config(
  {
    ignores: [
      "dist",
      "node_modules",
      "**/*.d.ts",
      "bun.lock",
      ".claude",
      "apps/web/dist",
      "apps/backend/dist",
    ],
  },
  {
    files: ["**/*.{ts,vue}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      "unused-imports": unusedImports,
      "import-x": importX,
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: sharedRules,
  },
  {
    files: ["apps/web/**/*.vue"],
    extends: [...vue.configs["flat/recommended"]],
    plugins: {
      "unused-imports": unusedImports,
      "import-x": importX,
    },
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: [".vue"],
      },
    },
    rules: {
      ...sharedRules,
      "vue/multi-word-component-names": "off",
      "vue/no-undef-components": "off",
      "vue/require-default-prop": "off",
    },
  },
  {
    files: ["apps/web/**"],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    files: ["apps/backend/**"],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  prettier,
);
