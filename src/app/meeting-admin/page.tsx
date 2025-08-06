'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Users, Edit, Bell, Clock } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export default function AdminMeetingPage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [isMicAllowed, setIsMicAllowed] = useState(true);
  const [isCamAllowed, setIsCamAllowed] = useState(true);
  const [isCodeVisible, setIsCodeVisible] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const [timer, setTimer] = useState('00:00:00');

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

  const handleAnnouncement = () => {
    alert(`Announcement: ${announcement}`);
  };

  return (
    <main
      className="min-h-screen flex flex-col transition-colors duration-500"
      style={{ backgroundColor: colors.background }}
    >
      <motion.div
        className="p-4 text-center text-xl font-semibold shadow-md"
        style={{ backgroundColor: colors.card, borderColor: colors.border, color: colors.text }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Admin Control Center
      </motion.div>

      <div className="flex flex-1 p-4">
        <motion.div
          className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>Question Control</h3>
            <Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() => alert('Change Question')}
            >
              <Edit size={20} /> Change Question
            </Button>
            <Button className="w-full"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() => setIsCodeVisible(!isCodeVisible)}
            >
              <Monitor size={20} />
              {isCodeVisible ? 'Hide Code' : 'Show Code'}
            </Button>
          </div>

          <div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>Participant Controls</h3>
            <Button className="w-full mb-2"
              style={{ backgroundColor: colors.accent, color: colors.card }}
              onClick={() => setIsMicAllowed(!isMicAllowed)}
            >
              <Mic size={20} /> {isMicAllowed ? 'Disallow Mic' : 'Allow Mic'}
            </Button>
            <Button className="w-full"
              style={{ backgroundColor: colors.accent, color: colors.card }}
              onClick={() => setIsCamAllowed(!isCamAllowed)}
            >
              <Video size={20} /> {isCamAllowed ? 'Disallow Cam' : 'Allow Cam'}
            </Button>
          </div>

          <div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}>Competition Controls</h3>
            <Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={handleAnnouncement}
            >
              <Bell size={20} /> Create Announcement
            </Button>
            <Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() => setTimer('00:15:00')}
            >
              <Clock size={20} /> Set Timer
            </Button>
            <Button className="w-full"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() => alert('End Competition')}
            >
              <LogOut size={20} /> End Competition
            </Button>
          </div>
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
      </div>
    </main>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Users, Edit, Bell, Clock } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export default function AdminMeetingPage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [isMicAllowed, setIsMicAllowed] = useState(true);
  const [isCamAllowed, setIsCamAllowed] = useState(true);
  const [isCodeVisible, setIsCodeVisible] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const [timer, setTimer] = useState('00:00:00');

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

  const handleAnnouncement = () => {
    alert(`Announcement: ${announcement}`);
  };

  return (
    3cmain
      className="min-h-screen flex flex-col transition-colors duration-500"
      style={{ backgroundColor: colors.background }}
    3e
      motion.div
        className="p-4 text-center text-xl font-semibold shadow-md"
        style={{ backgroundColor: colors.card, borderColor: colors.border, color: colors.text }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      3e
        Admin Control Center
      /motion.div3e

      div className="flex flex-1 p-4"3e
        motion.div
          className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        3e
          div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          3e
            h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}3eQuestion Control/h33e
            Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() =3e alert('Change Question')}
            3e
              Edit size={20} /3e Change Question
            /Button3e
            Button className="w-full"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() =3e alert('Allow/Disallow Code View')}
            3e
              Monitor size={20} /3e
              {isCodeVisible ? 'Hide Code' : 'Show Code'}
            /Button3e
          /div3e

          div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          3e
            h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}3eParticipant Controls/h33e
            Button className="w-full mb-2"
              style={{ backgroundColor: colors.accent, color: colors.card }}
              onClick={() =3e setIsMicAllowed(!isMicAllowed)}
            3e
              Mic size={20} /3e {isMicAllowed ? 'Disallow Mic' : 'Allow Mic'}
            /Button3e
            Button className="w-full"
              style={{ backgroundColor: colors.accent, color: colors.card }}
              onClick={() =3e setIsCamAllowed(!isCamAllowed)}
            3e
              Video size={20} /3e {isCamAllowed ? 'Disallow Cam' : 'Allow Cam'}
            /Button3e
          /div3e

          div className="rounded-xl shadow-lg p-4"
              style={{ backgroundColor: colors.secondary, borderColor: colors.border }}
          3e
            h3 className="text-lg font-semibold mb-2" style={{ color: colors.text }}3eCompetition Controls/h33e
            Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={handleAnnouncement}
            3e
              Bell size={20} /3e Create Announcement
            /Button3e
            Button className="w-full mb-2"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() =3e setTimer('00:15:00')}
            3e
              Clock size={20} /3e Set Timer
            /Button3e
            Button className="w-full"
              style={{ backgroundColor: colors.primary, color: colors.card }}
              onClick={() =3e alert('End Competition')}
            3e
              LogOut size={20} /3e End Competition
            /Button3e
          /div3e
        /motion.div3e

        motion.div
          className="hidden lg:flex flex-col w-64 border-l p-4"
          style={{ borderColor: colors.border, backgroundColor: colors.secondary }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        3e
          h3 className="text-lg font-semibold mb-4 flex items-center gap-2"
              style={{ color: colors.text }}
          3e
            Users size={20} /8e Participants
          /h39e
          :33cul className="space-y-2"3e
            {["You", "Ananya", "Dev", "Riya"].map((name, i) =3e (
              :35li
                key={i}
                className="rounded px-3 py-2 text-sm hover:opacity-90 transition"
                style={{ backgroundColor: colors.card, color: colors.text }}
              3e
                {name}
              :36/li3e
            ))}
          :33/ul3e

          :39h3 className="mt-6 text-lg font-semibold mb-2" style={{ color: colors.text }}3e
            Leaderboard
          :39/h33e
          :33ul className="space-y-2"3e
            {["John", "Emma", "Lily", "Alex"].map((name, i) =3e (
              :35li
                key={i}
                className="rounded px-3 py-2 text-sm hover:opacity-90 transition"
                style={{ backgroundColor: colors.card, color: colors.text }}
              3e
                {name}
              :36/li3e
            ))}
          :33/ul3e
        /motion.div3e
      /div3e
    /main3e
  );
}

'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Video, Mic, Users, Monitor, Share, LogOut, Settings } from 'lucide-react';

export default function AdminMeetingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-tr from-gray-950 to-gray-900 text-white px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-extrabold mb-2">Admin Meeting Room</h1>
        <p className="text-gray-400 text-sm">You are the host of this meeting</p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="col-span-3 rounded-2xl overflow-hidden border border-gray-700 shadow-lg bg-gray-800"
        >
          <div className="h-[450px] bg-black flex items-center justify-center text-gray-600 text-lg">
            <span>Meeting Video Feed (Placeholder)</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-gray-700 bg-gray-800 p-4 shadow-md"
        >
          <h2 className="text-xl font-semibold mb-4">Participants</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-green-400" />
              You (Host)
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-blue-400" />
              Guest 1
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-blue-400" />
              Guest 2
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 flex flex-wrap gap-4 justify-center"
      >
        <Button variant="secondary" className="gap-2">
          <Mic className="h-4 w-4" />
          Mute
        </Button>
        <Button variant="secondary" className="gap-2">
          <Video className="h-4 w-4" />
          Camera Off
        </Button>
        <Button variant="secondary" className="gap-2">
          <Share className="h-4 w-4" />
          Share Screen
        </Button>
        <Button variant="secondary" className="gap-2">
          <Monitor className="h-4 w-4" />
          Layout
        </Button>
        <Button variant="secondary" className="gap-2">
          <Settings className="h-4 w-4" />
          Settings
        </Button>
        <Button variant="destructive" className="gap-2">
          <LogOut className="h-4 w-4" />
          End Meeting
        </Button>
      </motion.div>
    </main>
  );
}
