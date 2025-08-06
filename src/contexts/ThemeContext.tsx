'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface Theme {
  name: string;
  light: {
    background: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    card: string;
    border: string;
    muted: string;
  };
  dark: {
    background: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    card: string;
    border: string;
    muted: string;
  };
}

const themes: Theme[] = [
  {
    name: 'Default',
    light: {
      background: '#FFFFFF',
      primary: '#3B82F6',
      secondary: '#E5E7EB',
      accent: '#10B981',
      text: '#1F2937',
      card: '#F9FAFB',
      border: '#D1D5DB',
      muted: '#6B7280',
    },
    dark: {
      background: '#111827',
      primary: '#3B82F6',
      secondary: '#374151',
      accent: '#10B981',
      text: '#F9FAFB',
      card: '#1F2937',
      border: '#4B5563',
      muted: '#9CA3AF',
    },
  },
  {
    name: 'Pastel',
    light: {
      background: '#FDFDFD',
      primary: '#FFB3B3',
      secondary: '#FFDFDF',
      accent: '#4D908E',
      text: '#333333',
      card: '#FFF5F5',
      border: '#FFD6D6',
      muted: '#666666',
    },
    dark: {
      background: '#2A1F2D',
      primary: '#FF6B9D',
      secondary: '#4A3C4D',
      accent: '#4D908E',
      text: '#F0E6F7',
      card: '#3D2C42',
      border: '#5A4A5F',
      muted: '#B8A3C7',
    },
  },
  {
    name: 'Elegant',
    light: {
      background: '#FFFFFF',
      primary: '#3F72AF',
      secondary: '#DBE2EF',
      accent: '#FF6F61',
      text: '#112D4E',
      card: '#F7F9FC',
      border: '#C5D1E8',
      muted: '#5A7BA8',
    },
    dark: {
      background: '#0F1419',
      primary: '#5A9FD4',
      secondary: '#1E2A3A',
      accent: '#FF8A80',
      text: '#E6F1FF',
      card: '#1A2332',
      border: '#2D3E52',
      muted: '#8DB4E2',
    },
  },
  {
    name: 'Natural',
    light: {
      background: '#F8F9FA',
      primary: '#8D8741',
      secondary: '#659DBD',
      accent: '#DAAD86',
      text: '#333333',
      card: '#FFFFFF',
      border: '#E9ECEF',
      muted: '#6C757D',
    },
    dark: {
      background: '#1A1F1C',
      primary: '#B8B25A',
      secondary: '#2C4A52',
      accent: '#E6C79A',
      text: '#F8F9FA',
      card: '#252B28',
      border: '#3E4A45',
      muted: '#A8B5B0',
    },
  },
  {
    name: 'Midnight',
    light: {
      background: '#F5F7FA',
      primary: '#2E3B4E',
      secondary: '#A8BCD0',
      accent: '#30E3CA',
      text: '#1E293B',
      card: '#FFFFFF',
      border: '#CBD5E1',
      muted: '#64748B',
    },
    dark: {
      background: '#0F172A',
      primary: '#334155',
      secondary: '#1E293B',
      accent: '#22D3EE',
      text: '#F1F5F9',
      card: '#1E293B',
      border: '#475569',
      muted: '#94A3B8',
    },
  },
  {
    name: 'Neon Glow',
    light: {
      background: '#FAFAFA',
      primary: '#6366F1',
      secondary: '#E0E7FF',
      accent: '#EC4899',
      text: '#1F2937',
      card: '#FFFFFF',
      border: '#E5E7EB',
      muted: '#6B7280',
    },
    dark: {
      background: '#0A0A0F',
      primary: '#8B5CF6',
      secondary: '#1E1B3A',
      accent: '#F472B6',
      text: '#F8FAFC',
      card: '#1A1625',
      border: '#2D2438',
      muted: '#A78BFA',
    },
  },
  {
    name: 'Spotify Dark',
    light: {
      background: '#F7F7F7',
      primary: '#1DB954',
      secondary: '#E8F5E8',
      accent: '#1ED760',
      text: '#191414',
      card: '#FFFFFF',
      border: '#E0E0E0',
      muted: '#535353',
    },
    dark: {
      background: '#121212',
      primary: '#1DB954',
      secondary: '#1A1A1A',
      accent: '#1ED760',
      text: '#FFFFFF',
      card: '#181818',
      border: '#282828',
      muted: '#B3B3B3',
    },
  },
  {
    name: 'Deep Ocean',
    light: {
      background: '#F8FAFC',
      primary: '#0EA5E9',
      secondary: '#E0F2FE',
      accent: '#06B6D4',
      text: '#0F172A',
      card: '#FFFFFF',
      border: '#CBD5E1',
      muted: '#475569',
    },
    dark: {
      background: '#0F1419',
      primary: '#38BDF8',
      secondary: '#1E293B',
      accent: '#22D3EE',
      text: '#F1F5F9',
      card: '#1E293B',
      border: '#334155',
      muted: '#94A3B8',
    },
  },
  {
    name: 'Crimson Dark',
    light: {
      background: '#FAFAFA',
      primary: '#DC2626',
      secondary: '#FEE2E2',
      accent: '#EF4444',
      text: '#1F2937',
      card: '#FFFFFF',
      border: '#E5E7EB',
      muted: '#6B7280',
    },
    dark: {
      background: '#1A1A1A',
      primary: '#FF0000',
      secondary: '#2A2A2A',
      accent: '#FF4444',
      text: '#FFFFFF',
      card: '#232323',
      border: '#404040',
      muted: '#A0A0A0',
    },
  },
  {
    name: 'CodeMeet Light',
    light: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      primary: '#4F46E5',
      secondary: '#E0E7FF',
      accent: '#8B5CF6',
      text: '#1E293B',
      card: '#FFFFFF',
      border: '#E2E8F0',
      muted: '#64748B',
    },
    dark: {
      background: '#0F172A',
      primary: '#6366F1',
      secondary: '#1E293B',
      accent: '#8B5CF6',
      text: '#F1F5F9',
      card: '#1E293B',
      border: '#334155',
      muted: '#94A3B8',
    },
  },
  {
    name: 'Final Light',
    light: {
      background: '#CBE3FF',
      primary: '#2563EB',
      secondary: '#DBEAFE',
      accent: '#3B82F6',
      text: '#1E293B',
      card: '#FFFFFF',
      border: '#93C5FD',
      muted: '#475569',
    },
    dark: {
      background: '#0F1419',
      primary: '#60A5FA',
      secondary: '#1E293B',
      accent: '#3B82F6',
      text: '#F1F5F9',
      card: '#1E293B',
      border: '#334155',
      muted: '#94A3B8',
    },
  },
];

interface ThemeContextType {
  currentTheme: Theme;
  isDarkMode: boolean;
  setTheme: (themeIndex: number) => void;
  toggleDarkMode: () => void;
  nextTheme: () => void;
  themeIndex: number;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeIndex, setThemeIndex] = useState(11); // Start with Final Light theme (index 11)
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Ensure we have a valid theme index with fallback
  const safeThemeIndex = (themeIndex >= 0 && themeIndex < themes.length) ? themeIndex : 11;
  const currentTheme = themes[safeThemeIndex] || themes[11]; // Always fallback to Final Light

  const setTheme = (index: number) => {
    if (index >= 0 && index < themes.length) {
      setThemeIndex(index);
      localStorage.setItem('themeIndex', index.toString());
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    // Auto-switch to appropriate theme based on mode
    if (newDarkMode) {
      // Switch to Crimson Dark theme (index 9)
      setThemeIndex(9);
      localStorage.setItem('themeIndex', '9');
    } else {
      // Switch to Final Light theme (index 11)
      setThemeIndex(11);
      localStorage.setItem('themeIndex', '11');
    }
  };

  const nextTheme = () => {
    const nextIndex = (themeIndex + 1) % themes.length;
    setTheme(nextIndex);
  };

  // Load theme from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    const isDark = savedDarkMode === 'true';
    
    setIsDarkMode(isDark);
    
    // Set theme based on dark mode
    if (isDark) {
      // Dark mode: use Crimson Dark theme (index 9)
      setThemeIndex(9);
    } else {
      // Light mode: use Final Light theme (index 11)
      setThemeIndex(11);
    }
    
    setIsInitialized(true);
  }, []);

  // Apply theme to CSS variables
  useEffect(() => {
    if (!isInitialized || !currentTheme) return;
    
    const root = document.documentElement;
    const colors = isDarkMode ? currentTheme.dark : currentTheme.light;

    if (colors) {
      root.style.setProperty('--theme-background', colors.background);
      root.style.setProperty('--theme-primary', colors.primary);
      root.style.setProperty('--theme-secondary', colors.secondary);
      root.style.setProperty('--theme-accent', colors.accent);
      root.style.setProperty('--theme-text', colors.text);
      root.style.setProperty('--theme-card', colors.card);
      root.style.setProperty('--theme-border', colors.border);
      root.style.setProperty('--theme-muted', colors.muted);
    }

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [currentTheme, isDarkMode, isInitialized]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        isDarkMode,
        setTheme,
        toggleDarkMode,
        nextTheme,
        themeIndex,
        themes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
