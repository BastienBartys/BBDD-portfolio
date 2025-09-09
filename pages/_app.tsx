import type { AppProps } from 'next/app'
import '../styles/globals.css'
import { instrumentSans, instrumentSansItalic, instrumentSerif, instrumentSerifItalic } from '../lib/fonts'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`${instrumentSans.variable} ${instrumentSansItalic.variable} ${instrumentSerif.variable} ${instrumentSerifItalic.variable}`}>
      <Component {...pageProps} />
    </main>
  )
} 