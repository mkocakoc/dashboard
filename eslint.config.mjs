import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "seo-companion/title": "off",
      "seo-companion/description": "off",
      "seo-companion/og-title": "off",
      "seo-companion/og-description": "off",
      "seo-companion/og-image": "off",
      "seo-companion/heading-order": "off"
    }
  }
];

export default eslintConfig;
