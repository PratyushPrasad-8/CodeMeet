'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { Users, Video, ArrowRight } from 'lucide-react';

export default function JoinPage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [meetingId, setMeetingId] = useState('');
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Get current colors based on theme and mode with fallback
  const currentColors = isDarkMode ? currentTheme?.dark : currentTheme?.light;
  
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
  
  const colors = currentColors || fallbackColors;

  const handleJoin = async () => {
    if (meetingId && username) {
      setIsLoading(true);
      // Simulate loading for better UX
      setTimeout(() => {
        router.push(`/meeting/${meetingId}?user=${username}`);
        setIsLoading(false);
      }, 1000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <main 
      className="min-h-screen flex items-center justify-center px-6 py-10 transition-colors duration-500"
      style={{
        background: `linear-gradient(135deg, ${colors.background}, ${colors.secondary})`,
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <Card 
          className="shadow-2xl rounded-2xl border-2 backdrop-blur-sm"
          style={{
            backgroundColor: colors.card + 'E6',
            borderColor: colors.border,
          }}
        >
          <CardContent className="p-8">
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
              <div 
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg"
                style={{ backgroundColor: colors.primary }}
              >
                <Video className="w-8 h-8" style={{ color: colors.card }} />
              </div>
              <h1 
                className="text-3xl font-bold mb-2"
                style={{ color: colors.text }}
              >
                Join Meeting
              </h1>
              <p 
                className="text-sm"
                style={{ color: colors.muted }}
              >
                Connect with your team in seconds
              </p>
            </motion.div>

            {/* Form */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-2">
                <label 
                  className="text-sm font-medium"
                  style={{ color: colors.text }}
                >
                  Meeting ID
                </label>
                <div className="relative">
                  <Users 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
                    style={{ color: colors.muted }}
                  />
                  <Input
                    type="text"
                    placeholder="Enter meeting ID"
                    value={meetingId}
                    onChange={(e) => setMeetingId(e.target.value)}
                    className="pl-10 py-3 rounded-lg border-2 transition-all duration-200 focus:ring-2 focus:ring-opacity-50"
                    style={{
                      backgroundColor: colors.secondary,
                      borderColor: colors.border,
                      color: colors.text,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label 
                  className="text-sm font-medium"
                  style={{ color: colors.text }}
                >
                  Your Name
                </label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="py-3 rounded-lg border-2 transition-all duration-200 focus:ring-2 focus:ring-opacity-50"
                  style={{
                    backgroundColor: colors.secondary,
                    borderColor: colors.border,
                    color: colors.text,
                  }}
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleJoin}
                  disabled={!meetingId || !username || isLoading}
                  className="w-full py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: colors.primary,
                    color: colors.card,
                  }}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Join Now
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.div>

            {/* Footer */}
            <motion.div variants={itemVariants} className="mt-6 text-center">
              <p 
                className="text-xs"
                style={{ color: colors.muted }}
              >
                Need help? Contact support
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
