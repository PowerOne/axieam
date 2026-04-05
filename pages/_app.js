import { Roboto, Open_Sans } from "next/font/google";

import "@/styles/globals.css";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${roboto.variable} ${openSans.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
