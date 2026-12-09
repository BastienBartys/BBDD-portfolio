import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  // Your custom configs here
  rules: {
    "vue/html-self-closing": "off",
    "vue/html-end-tags": "off",
    "vue/multi-word-component-names": "off",
    "@typescript-eslint/no-unused-vars": "warn",
    // Render text with {{ }}. v-html turns any string that ever comes from outside into XSS (issue #11).
    "vue/no-v-html": "error",
  },
});
