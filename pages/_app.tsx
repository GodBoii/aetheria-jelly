import { AppProps } from "next/app";
import {
  Bagel_Fat_One,
  Outfit,
  DM_Sans,
  Instrument_Serif,
} from "next/font/google";
import "../styles/globals.css";
import "../styles/experience.css";
import "../styles/liquid-glass.css";
import "../styles/jelly.css";
import "../styles/jelly-motion.css";
const bubble = Bagel_Fat_One({
  subsets: ["latin"],
  weight: "400",
  adjustFontFallback: false,
  variable: "--bubble",
});
const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  adjustFontFallback: false,
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bubble.variable} ${display.variable} ${body.variable} ${serif.variable} site-root`}>
      <Component {...pageProps} />
    </div>
  );
}
