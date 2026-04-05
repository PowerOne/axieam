import { Html, Head, Main, NextScript } from "next/document";

const themeScript = `
(function(){
  try {
    var k = 'axiaeam-theme';
    var t = localStorage.getItem(k);
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (t === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body className="min-h-screen bg-white transition-colors dark:bg-slate-950">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
