import localFont from 'next/font/local';

// Instrument Sans Variable Font (Normal)
export const instrumentSans = localFont({
  src: '../fonts/InstrumentSans-VariableFont_wdth,wght.ttf',
  variable: '--font-instrument-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// Instrument Sans Variable Font (Italic)
export const instrumentSansItalic = localFont({
  src: '../fonts/InstrumentSans-Italic-VariableFont_wdth,wght.ttf',
  variable: '--font-instrument-sans-italic',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// Instrument Serif Font (Normal)
export const instrumentSerif = localFont({
  src: '../fonts/InstrumentSerif-Regular.ttf',
  variable: '--font-instrument-serif',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

// Instrument Serif Font (Italic)
export const instrumentSerifItalic = localFont({
  src: '../fonts/InstrumentSerif-Italic.ttf',
  variable: '--font-instrument-serif-italic',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});