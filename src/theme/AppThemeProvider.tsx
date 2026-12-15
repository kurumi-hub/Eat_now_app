"use client";

import { useEffect, type ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";

import {
  ACCOUNT_PREFERENCES_CHANGED_EVENT,
  applyAccountPreferences,
  readStoredAccountPreferences,
  type StoredAccountPreferences,
} from "@/utils/accountPreferences";
import { appTheme } from "./theme";

type AppThemeProviderProps = {
  children: ReactNode;
};

export default function AppThemeProvider({ children }: AppThemeProviderProps) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = (preferences = readStoredAccountPreferences()) => {
      applyAccountPreferences(preferences);
    };
    const handlePreferenceChange = (event: Event) => {
      sync((event as CustomEvent<StoredAccountPreferences>).detail);
    };
    const handleSystemThemeChange = () => sync();
    const handleStorageChange = () => sync();

    sync();
    window.addEventListener(
      ACCOUNT_PREFERENCES_CHANGED_EVENT,
      handlePreferenceChange
    );
    media.addEventListener("change", handleSystemThemeChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        ACCOUNT_PREFERENCES_CHANGED_EVENT,
        handlePreferenceChange
      );
      media.removeEventListener("change", handleSystemThemeChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  );
}
