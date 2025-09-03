<script setup lang="ts"></script>

<template>
  <NuxtPage />
</template>
<style>
/* Font definitions */
@font-face {
  font-family: "Instrument Sans";
  src: url("/fonts/InstrumentSans-VariableFont_wdth,wght.ttf") format("truetype-variations");
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Sans";
  src: url("/fonts/InstrumentSans-Italic-VariableFont_wdth,wght.ttf") format("truetype-variations");
  font-weight: 100 900;
  font-stretch: 75% 125%;
  font-style: italic;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Serif";
  src: url("/fonts/InstrumentSerif-Regular.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Serif";
  src: url("/fonts/InstrumentSerif-Italic.ttf") format("truetype");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}

/* CSS Variables */
:root {
  --font-instrument-sans: "Instrument Sans", system-ui, sans-serif;
  --font-instrument-serif: "Instrument Serif", Georgia, serif;
}

/* Global styles */
body {
  font-family: var(--font-instrument-sans);
}
</style>
