'use client';

import { motion } from 'framer-motion';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Users } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export default function UserMeetingPage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);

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

  return (
    <div
      className="h-screen w-full flex flex-col transition-colors duration-500"
      style={{ backgroundColor: colors.background }}
    >
      <motion.div
        className="p-4 text-center text-xl font-semibold shadow-md"
        style={{ backgroundColor: colors.card, borderColor: colors.border, color: colors.text }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Live Meeting Room
      </motion.div>

      <div className="flex flex-1 overflow-hidden">
        <motion.div
          className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="rounded-xl shadow-lg aspect-video flex items-center justify-center text-2xl"
              style={{ backgroundColor: colors.card, color: colors.text }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              User {i + 1}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="hidden lg:flex flex-col w-64 border-l p-4"
          style={{ borderColor: colors.border, backgroundColor: colors.secondary }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"
              style={{ color: colors.text }}
          >
            <Users size={20} /> Participants
          </h3>
          <ul className="space-y-2">
            {["You", "Ananya", "Dev", "Riya"].map((name, i) => (
              <li
                key={i}
                className="rounded px-3 py-2 text-sm hover:opacity-90 transition"
                style={{ backgroundColor: colors.card, color: colors.text }}
              >
                {name}
              </li>
            ))}
          </ul>

          <h3 className="mt-6 text-lg font-semibold mb-2" style={{ color: colors.text }}>
            Leaderboard
          </h3>
          <ul className="space-y-2">
            {["John", "Emma", "Lily", "Alex"].map((name, i) => (
              <li
                key={i}
                className="rounded px-3 py-2 text-sm hover:opacity-90 transition"
                style={{ backgroundColor: colors.card, color: colors.text }}
              >
                {name}
              </li>
            ))}
          </ul>

        </motion.div>

        <motion.div
          className="flex-1 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="rounded-xl shadow-lg"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>Code Editor</h3>
            <textarea rows="20" className="w-full h-full p-4 rounded-lg resize-none"
                style={{ backgroundColor: colors.card, color: colors.text, borderColor: colors.border }}></textarea>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="p-4 flex justify-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <button
          className="w-full max-w-3xl py-2 rounded-lg font-semibold text-center"
          style={{ backgroundColor: colors.primary, color: colors.card }}
          onClick={() => alert('Viewing question...')}
        >
          View Question
        </button>
      </motion.div>

      <motion.div
        className="p-4 flex justify-center gap-6 border-t"
        style={{ borderColor: colors.border, backgroundColor: colors.card }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <button
          onClick={() => setIsMicOn(!isMicOn)}
          className="hover:opacity-90 transition"
          style={{ backgroundColor: colors.card, color: colors.text }}
        >
          {isMicOn ? <Mic size={20} /> : <MicOff size={20} />}
        </button>
        <button
          onClick={() => setIsCamOn(!isCamOn)}
          className="hover:opacity-90 transition"
          style={{ backgroundColor: colors.card, color: colors.text }}
        >
          {isCamOn ? <Video size={20} /> : <VideoOff size={20} />}
        </button>
        <button
          className="hover:opacity-90 transition"
          style={{ backgroundColor: colors.accent, color: colors.card }}
          onClick={() => alert('Leaving meeting...')}
        >
          <PhoneOff size={20} />
        </button>
      </motion.div>
    </div>
  );
}
