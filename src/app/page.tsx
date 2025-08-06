'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useTheme } from '@/contexts/ThemeContext';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import { 
  Calendar, 
  Code, 
  Users, 
  Video, 
  Moon, 
  Sun,
  User,
  LogOut,
  Settings,
  Activity,
  Trophy,
  Clock,
  Play,
  UserPlus
} from 'lucide-react';

export default function HomePage() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const router = useRouter();
  const { currentTheme, isDarkMode, toggleDarkMode, nextTheme } = useTheme();

  // Sign-in check (replace with real auth logic later)
  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsSignedIn(!!user);
  }, []);

  const alertSignIn = () => {
    if (!isSignedIn) alert('Please sign in first to continue.');
  };

  const navigate = (href: string) => {
    if (!isSignedIn) alertSignIn();
    else router.push(href);
  };

  // Fallback to default theme if currentTheme is undefined
  const defaultTheme = {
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
  };
  
  const themeToUse = currentTheme || defaultTheme;
  const currentColors = isDarkMode ? themeToUse.dark : themeToUse.light;

  return (
    <main 
      className="min-h-screen transition-colors duration-300"
      style={{
        background: currentColors.background,
        color: currentColors.text,
      }}
    >
      {/* Theme Switcher Component */}
      <ThemeSwitcher />
      
      {/* Navbar - Always Light */}
      <header 
        className="flex items-center justify-between px-6 py-4 shadow-md transition-colors duration-300 backdrop-blur-sm"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        }}
      >
        <motion.h1 
          className="text-2xl font-bold"
          style={{ color: '#1E293B' }}
          whileHover={{ scale: 1.05 }}
        >
          CodeMeet
        </motion.h1>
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
              <Link href="/profile" className="hover:underline text-slate-700 hover:text-slate-900">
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

      {/* Hero */}
      <motion.section
        className="text-center py-16 px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          className="text-4xl font-extrabold mb-4"
          style={{ color: currentColors.text }}
          whileHover={{ scale: 1.02 }}
        >
          Welcome to CodeMeet
        </motion.h2>
        <motion.p 
          className="text-lg mb-8"
          style={{ color: currentColors.muted }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Join or host coding tests with video conferencing. Practice problems like LeetCode.
        </motion.p>
        
        {/* Quick Stats */}
        <motion.div 
          className="flex justify-center gap-8 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { icon: Users, label: '1000+ Users', value: '1K+' },
            { icon: Video, label: 'Meetings Hosted', value: '500+' },
            { icon: Code, label: 'Problems Solved', value: '10K+' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: currentColors.primary }}
              >
                <Icon className="w-6 h-6" style={{ color: currentColors.text }} />
              </div>
              <div className="font-bold" style={{ color: currentColors.text }}>{value}</div>
              <div className="text-sm" style={{ color: currentColors.muted }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.section>

      {/* Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 pb-12 max-w-4xl mx-auto">
        {[
          { 
            title: 'Join Meeting', 
            description: 'Join scheduled coding tests and interviews.', 
            href: '/join',
            icon: Users,
            color: currentColors.primary
          },
          { 
            title: 'Create New Meeting', 
            description: 'Schedule or start a coding session instantly.', 
            href: '/create',
            icon: Play,
            color: currentColors.accent
          },
          { 
            title: 'Calendar', 
            description: 'Manage your schedule and set reminders.', 
            href: '/calendar',
            icon: Calendar,
            color: currentColors.secondary
          },
          { 
            title: 'Solve Questions', 
            description: 'Practice coding with curated problem sets.', 
            href: '/solve',
            icon: Code,
            color: currentColors.primary
          },
        ].map(({ title, href, description, icon: Icon, color }, index) => (
          <motion.div
            key={title}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onClick={() => navigate(href)}
            className="cursor-pointer"
          >
            <Card 
              className="h-full transition-all duration-300 border-2 hover:shadow-xl"
              style={{
                backgroundColor: currentColors.card,
                borderColor: currentColors.border,
              }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: color + '20', border: `1px solid ${color}` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: color }} />
                  </div>
                  <CardTitle style={{ color: currentColors.text }}>{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm" style={{ color: currentColors.muted }}>
                  {description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <Badge 
                    variant="outline" 
                    style={{ 
                      borderColor: color,
                      color: color,
                      backgroundColor: color + '10'
                    }}
                  >
                    Click to {title.includes('Solve') ? 'Practice' : 'Start'}
                  </Badge>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    →
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <footer 
        className="text-center py-6 border-t text-sm"
        style={{
          borderTopColor: currentColors.border,
          backgroundColor: currentColors.card,
        }}
      >
        <motion.p
          style={{ color: currentColors.muted }}
          whileHover={{ scale: 1.02 }}
        >
          <Link 
            href="/about" 
            className="hover:underline transition-colors duration-200"
            style={{ color: currentColors.text }}
          >
            About Us
          </Link> |{' '}
          <Link 
            href="/contact" 
            className="hover:underline transition-colors duration-200"
            style={{ color: currentColors.text }}
          >
            Contact Us
          </Link>
        </motion.p>
        <motion.p 
          className="mt-2 text-xs"
          style={{ color: currentColors.muted }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          © 2024 CodeMeet. Built with ❤️ for developers.
        </motion.p>
      </footer>
    </main>
  );
}
