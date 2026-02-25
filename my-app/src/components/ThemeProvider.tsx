'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Default theme provider value to prevent errors
const defaultThemeContext: ThemeContextType = {
  theme: 'light',
  toggleTheme: () => {},
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  // Define applyTheme function first (before useEffect)
  const applyTheme = (newTheme: Theme) => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      // Remove both classes first to ensure clean state
      root.classList.remove('dark', 'light');
      // Add the appropriate class
      if (newTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.add('light');
      }
    }
  };

  useEffect(() => {
    setMounted(true);
    // Check localStorage or system preference
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme') as Theme | null;
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = stored || (systemPrefersDark ? 'dark' : 'light');
      setTheme(initialTheme);
      // Apply theme immediately
      applyTheme(initialTheme);
    }
  }, []);

  // Apply theme whenever it changes
  useEffect(() => {
    if (mounted) {
      applyTheme(theme);
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme);
    }
    // Apply theme immediately on toggle
    applyTheme(newTheme);
  };

  // Always provide context - don't conditionally render Provider
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  // Return default context if not provided (shouldn't happen, but prevents errors)
  if (context === undefined) {
    console.warn('useTheme called outside ThemeProvider, using default theme');
    return defaultThemeContext;
  }
  return context;
}