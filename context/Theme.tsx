"use client";
import { ThemeProvider, ThemeProviderProps } from "next-themes";
export function Providers({ children } : ThemeProviderProps ) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
    </ThemeProvider>
  );
}