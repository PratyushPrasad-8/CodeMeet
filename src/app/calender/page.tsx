'use client';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Calendar as ReactCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function CalendarPage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState('');
  const [start, setStart] = useState(new Date());
  const [end, setEnd] = useState(new Date());

  const handleAddEvent = () => {
    const newEvent = {
      title,
      start,
      end,
    };
    setEvents([...events, newEvent]);
  };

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

  return (
    <div 
      className="p-4 min-h-screen transition-colors duration-500"
      style={{ background: `linear-gradient(135deg, ${colors.background}, ${colors.secondary})` }}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <h1 
          className="text-3xl font-bold text-center mb-8"
          style={{ color: colors.text }}
        >My Calendar</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <div style={{ backgroundColor: colors.card }} className="rounded-xl shadow-md">
            <ReactCalendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 500 }}
            />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block font-medium" style={{ color: colors.text }}>Event Title</label>
              <Input
                placeholder="Enter event title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  backgroundColor: colors.secondary,
                  color: colors.text,
                  borderColor: colors.border
                }}
              />
            </div>
            <div>
              <label className="block font-medium" style={{ color: colors.text }}>Start Date & Time</label>
              <Input
                type="datetime-local"
                value={format(start, "yyyy-MM-dd'T'HH:mm")}
                onChange={(e) => setStart(new Date(e.target.value))}
                style={{
                  backgroundColor: colors.secondary,
                  color: colors.text,
                  borderColor: colors.border
                }}
              />
            </div>
            <div>
              <label className="block font-medium" style={{ color: colors.text }}>End Date & Time</label>
              <Input
                type="datetime-local"
                value={format(end, "yyyy-MM-dd'T'HH:mm")}
                onChange={(e) => setEnd(new Date(e.target.value))}
                style={{
                  backgroundColor: colors.secondary,
                  color: colors.text,
                  borderColor: colors.border
                }}
              />
            </div>
            <Button 
              onClick={handleAddEvent} 
              className="w-full mt-4 font-semibold transition-all duration-300"
              style={{
                backgroundColor: colors.primary,
                color: colors.card
              }}
            >Add Event</Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

