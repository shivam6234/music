"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "../theme";
import "./styles/globals.css";
import createEmotionCache from "./utils/createEmotionCache";
import { store } from "./store/store";

const clientSideEmotionCache = createEmotionCache();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CacheProvider value={clientSideEmotionCache}>
          <Provider store={store}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <div className="app-container">{children}</div>
            </ThemeProvider>
          </Provider>
        </CacheProvider>
      </body>
    </html>
  );
}
