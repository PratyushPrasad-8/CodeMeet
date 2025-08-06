'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Moon, 
  Sun,
  User,
  LogOut,
  Settings,
  UserPlus,
  Home
} from 'lucide-react';

export default function Navigation() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const { currentTheme, isDarkMode, toggleDarkMode, nextTheme } = useTheme();

  // Sign-in check (replace with real auth logic later)
  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsSignedIn(!!user);
  }, []);

  return (
    <header 
      className="flex items-center justify-between px-6 py-4 shadow-md transition-colors duration-300 backdrop-blur-sm sticky top-0 z-40"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
      }}
    >
      <motion.div className="flex items-center gap-4">
        <Link href="/">
          <motion.h1 
            className="text-2xl font-bold cursor-pointer"
            style={{ color: '#1E293B' }}
            whileHover={{ scale: 1.05 }}
          >
            CodeMeet
          </motion.h1>
        </Link>
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
          <Home className="w-4 h-4 mr-1 inline" />
          Home
        </Link>
      </motion.div>

      <nav className="flex items-center gap-4">
        {/* Theme Control Buttons */}
        <motion.button
          onClick={nextTheme}
          className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
          style={{
            backgroundColor: '#E0E7FF',
            color: '#4F46E5',
            borderColor: '#C7D2FE',
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="w-4 h-4 mr-1 inline" />
          {currentTheme?.name || 'CodeMeet Light'}
        </motion.button>

        <motion.button
          onClick={toggleDarkMode}
          className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
          style={{
            backgroundColor: '#F1F5F9',
            color: '#475569',
            borderColor: '#E2E8F0',
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isDarkMode ? <Sun className="w-4 h-4 mr-1 inline" /> : <Moon className="w-4 h-4 mr-1 inline" />}
          {isDarkMode ? 'Light' : 'Dark'}
        </motion.button>

        {isSignedIn ? (
          <>
            <Link href="/profile" className="hover:underline text-slate-700 hover:text-slate-900 transition-colors">
              <User className="w-4 h-4 mr-1 inline" />
              Profile
            </Link>
            <motion.button
              onClick={() => {
                localStorage.removeItem('user');
                setIsSignedIn(false);
              }}
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200"
              style={{
                backgroundColor: '#EF4444',
                color: '#FFFFFF',
              }}
              whileHover={{ scale: 1.05, backgroundColor: '#DC2626' }}
              whileTap={{ scale: 0.95 }}
            >
              <LogOut className="w-4 h-4 mr-1 inline" />
              Sign Out
            </motion.button>
          </>
        ) : (
          <motion.button
            onClick={() => {
              localStorage.setItem('user', 'demo');
              setIsSignedIn(true);
            }}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200"
            style={{
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <UserPlus className="w-4 h-4 mr-1 inline" />
            Sign In with Google
          </motion.button>
        )}
      </nav>
    </header>
  );
}
