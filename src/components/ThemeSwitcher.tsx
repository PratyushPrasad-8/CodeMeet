'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ThemeSwitcher: React.FC = () => {
  const { currentTheme, isDarkMode, toggleDarkMode } = useTheme();

  // Safety check to prevent undefined errors during initialization
  if (!currentTheme) {
    return null;
  }

  const previewColors = isDarkMode ? currentTheme.dark : currentTheme.light;

  return (
    <div className="relative">
      {/* Development Theme Controls */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
        {/* Dark/Light Mode Toggle */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={toggleDarkMode}
            className="bg-theme-secondary hover:bg-theme-accent text-theme-text border border-theme-border shadow-lg"
            style={{
              backgroundColor: previewColors.secondary,
              color: previewColors.text,
              borderColor: previewColors.border,
            }}
          >
            {isDarkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
            {isDarkMode ? 'Light' : 'Dark'}
          </Button>
        </motion.div>

        {/* Current Theme Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-center"
          style={{ color: previewColors.muted }}
        >
          <div>{currentTheme.name}</div>
          <div>{isDarkMode ? 'Dark' : 'Light'} Mode</div>
        </motion.div>
      </div>

    </div>
  );
};

export default ThemeSwitcher;
