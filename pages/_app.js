import "../styles/global.css";
// import "tailwindcss/tailwind.css";

import { ThemeProvider } from "next-themes";
function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider
      enableSystem={false}
      forcedTheme="light"
      defaultTheme="light"
      attribute="class"
    >
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
