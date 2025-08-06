'use client';

import { motion } from 'framer-motion';
import { User, Mail, CalendarCheck, Code2, Trophy, Phone, MapPin, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

export default function ProfilePage() {
  const { currentTheme, isDarkMode } = useTheme();
  
  // Get current colors based on theme and mode with fallback
  const currentColors = isDarkMode ? currentTheme?.dark : currentTheme?.light;
  
  // Fallback colors in case theme isn't loaded yet
  const fallbackColors = {
    background: isDarkMode ? '#1A1A1A' : '#CBE3FF',
    primary: isDarkMode ? '#FF0000' : '#2563EB',
    secondary: isDarkMode ? '#2A2A2A' : '#DBEAFE',
    accent: isDarkMode ? '#FF4444' : '#3B82F6',
    text: isDarkMode ? '#FFFFFF' : '#1E293B',
    card: isDarkMode ? '#232323' : '#FFFFFF',
    border: isDarkMode ? '#404040' : '#93C5FD',
    muted: isDarkMode ? '#A0A0A0' : '#475569',
  };
  
  // Use current colors or fallback
  const colors = currentColors || fallbackColors;
  const theme = currentTheme || { name: isDarkMode ? 'Crimson Dark' : 'Final Light' };

  return (
    <main 
      className="min-h-screen px-6 py-10 transition-colors duration-300"
      style={{
        background: colors.background,
        minHeight: 'calc(100vh - 80px)', // Account for navigation height
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto rounded-2xl shadow-xl p-8 space-y-10 border-2"
        style={{
          backgroundColor: colors.card,
          borderColor: colors.border,
        }}
      >
        {/* User Info */}
        <div className="flex flex-col items-center text-center space-y-4">
          <img
            src="https://api.dicebear.com/9.x/lorelei/svg?seed=kol"
            alt="User Avatar"
            className="w-28 h-28 rounded-full border-4"
            style={{ borderColor: colors.primary }}
          />
          <div>
            <h2 className="text-3xl font-bold" style={{ color: colors.text }}>Pratyush Prasad</h2>
            <p style={{ color: colors.muted }}>B.Tech CSE | AI Enthusiast | Full-stack Developer</p>
          </div>
          <Button 
            className="mt-4 py-2 px-4 rounded-lg shadow-md transition-all duration-200 hover:opacity-90 border"
            style={{
              backgroundColor: colors.primary,
              color: colors.card,
              borderColor: colors.border,
            }}
          >
            <Edit size={18} className="mr-2" />
            Edit Profile
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <StatCard icon={<Code2 size={28} />} label="Problems Solved" value="156" colors={colors} />
          <StatCard icon={<Trophy size={28} />} label="Accuracy" value="87%" colors={colors} />
          <StatCard icon={<CalendarCheck size={28} />} label="Streak" value="21 days" colors={colors} />
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-2 gap-4">
          <InfoRow icon={<User />} label="Username" value="pratyush.dev" colors={colors} />
          <InfoRow icon={<Mail />} label="Email" value="pratyush@example.com" colors={colors} />
          <InfoRow icon={<Phone />} label="Phone" value="+1234567890" colors={colors} />
          <InfoRow icon={<MapPin />} label="Location" value="San Francisco, CA" colors={colors} />
        </div>
      </motion.div>
    </main>
  );
}

function StatCard({ icon, label, value, colors }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  colors: any;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="rounded-xl p-6 flex flex-col items-center shadow-lg transition-all duration-200"
      style={{
        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
        color: colors.card,
      }}
    >
      <div className="mb-3">{icon}</div>
      <p className="text-xl font-semibold">{value}</p>
      <p className="text-sm opacity-80">{label}</p>
    </motion.div>
  );
}

function InfoRow({ icon, label, value, colors }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  colors: any;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-4 p-4 rounded-lg shadow-sm transition-all duration-150 border"
      style={{
        backgroundColor: colors.secondary,
        borderColor: colors.border,
      }}
    >
      <div style={{ color: colors.primary }}>{icon}</div>
      <div>
        <p className="text-sm font-medium" style={{ color: colors.muted }}>{label}</p>
        <p className="text-lg font-bold" style={{ color: colors.text }}>{value}</p>
      </div>
    </motion.div>
  );
}
