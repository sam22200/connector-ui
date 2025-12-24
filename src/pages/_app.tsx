import type { AppProps } from "next/app";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="connector-ui-theme">
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
