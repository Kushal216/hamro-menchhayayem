'use client';

import { ThemeProvider } from 'next-themes';

export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      storageKey="hamro-theme"
    >
      {children}
    </ThemeProvider>
  );
}
