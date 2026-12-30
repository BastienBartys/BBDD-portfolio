import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  // Your custom configs here
  rules: {
    "vue/html-self-closing": "off",
    "vue/html-end-tags": "off",
    "vue/multi-word-component-names": "off",
    // Formatting (issue #74): keep short elements and their attributes on one line.
    // With long Tailwind class lists, one attribute or text per line makes templates
    // much longer without making them clearer.
    "vue/max-attributes-per-line": "off",
    "vue/singleline-html-element-content-newline": "off",
    // Single quotes, but a string that contains one may use double quotes instead of
    // escaping it: "'none'", not '\'none\'' (the CSP in nuxt.config.ts is full of them).
    "@stylistic/quotes": ["error", "single", { avoidEscape: true }],
    "@typescript-eslint/no-unused-vars": "warn",
    // Render text with {{ }}. v-html turns any string that ever comes from outside into XSS (issue #11).
    "vue/no-v-html": "error",
  },
});
