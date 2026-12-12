import "../styles/globals.scss";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      {/* The font variables are defined on this wrapper, so the page content has to sit inside it. */}
      <div className={`shell ${body.variable} ${display.variable} ${mono.variable}`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}
export default MyApp;
