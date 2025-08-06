// app/solve/page.tsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useTheme } from '@/contexts/ThemeContext';

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Array", "HashMap"],
    solved: true,
  },
  {
    id: 2,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    tags: ["String", "Sliding Window"],
    solved: false,
  },
  {
    id: 3,
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    tags: ["Heap", "Linked List", "Divide and Conquer"],
    solved: false,
  },
  {
    id: 4,
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    tags: ["Tree", "BFS"],
    solved: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      type: "spring",
    },
  }),
};

export default function SolvePage() {
  const { currentTheme, isDarkMode } = useTheme();
  const [filter, setFilter] = useState("All");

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

  const filteredProblems =
    filter === "All"
      ? problems
      : problems.filter((p) => p.difficulty === filter);

  const getDifficultyColors = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return { bg: colors.accent, text: colors.card };
      case "Medium":
        return { bg: colors.primary, text: colors.card };
      case "Hard":
        return { bg: colors.secondary, text: colors.text };
      default:
        return { bg: colors.muted, text: colors.card };
    }
  };

  return (
    <main 
      className="min-h-screen px-6 py-10 transition-colors duration-500"
      style={{
        background: `linear-gradient(135deg, ${colors.background}, ${colors.card})`,
        minHeight: 'calc(100vh - 80px)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <h1 
          className="text-4xl font-bold text-center mb-6"
          style={{ color: colors.text }}
        >
          Practice Problems
        </h1>

        <div className="flex justify-center gap-4 mb-8">
          {["All", "Easy", "Medium", "Hard"].map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className="px-4 py-2 text-sm rounded-full transition-all duration-200 shadow-md border"
              style={{
                backgroundColor: filter === level ? colors.primary : colors.secondary,
                color: filter === level ? colors.card : colors.text,
                borderColor: colors.border,
              }}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredProblems.map((problem, i) => {
            const diffColors = getDifficultyColors(problem.difficulty);
            return (
              <motion.div
                key={problem.id}
                className="rounded-xl p-5 shadow-xl transition-all duration-300 border-2"
                style={{
                  backgroundColor: problem.solved ? colors.accent + '20' : colors.card,
                  borderColor: colors.border,
                }}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                <h2 
                  className="text-xl font-semibold mb-2"
                  style={{ color: colors.text }}
                >
                  {problem.title}
                </h2>
                <p
                  className="inline-block px-3 py-1 text-xs rounded-full font-medium shadow-sm"
                  style={{
                    backgroundColor: diffColors.bg,
                    color: diffColors.text,
                  }}
                >
                  {problem.difficulty}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {problem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-md shadow-sm"
                      style={{
                        backgroundColor: colors.secondary,
                        color: colors.text,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4">
                  <button 
                    className="w-full py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-md hover:opacity-90"
                    style={{
                      backgroundColor: colors.primary,
                      color: colors.card,
                    }}
                  >
                    {problem.solved ? "Solve Again" : "Solve Now"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
