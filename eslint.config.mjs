import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  // Your custom configs here
  rules: {
    "vue/html-self-closing": "off",
    "vue/html-end-tags": "off",
    "vue/multi-word-component-names": "off",
    "@typescript-eslint/no-unused-vars": "warn",
  },
});
