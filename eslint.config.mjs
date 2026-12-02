import js from "@eslint/js";
import react from "eslint-plugin-react";

export default [
  { ignores: ["dist/**", "public/**", "coverage/**"] },
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react },
    rules: {
      "no-dupe-keys": js.configs.recommended.rules["no-dupe-keys"],
      "no-unreachable": js.configs.recommended.rules["no-unreachable"],
      "react/jsx-no-undef": "error",
      "react/jsx-no-duplicate-props": "error",
    },
  },
];
