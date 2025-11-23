'use client';

import { motion } from 'framer-motion';
import { Brain, Sparkles, ArrowRight, Code2, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

interface EntryScreenProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onEnter: () => void;
}

export function EntryScreen({ title, subtitle, buttonText, onEnter }: EntryScreenProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const particlePositions = [
    { left: 10, top: 20, delay: 0, duration: 4 },
    { left: 80, top: 15, delay: 0.5, duration: 5 },
    { left: 30, top: 60, delay: 1, duration: 4.5 },
    { left: 70, top: 80, delay: 1.5, duration: 5.2 },
    { left: 50, top: 30, delay: 0.8, duration: 4.2 },
    { left: 20, top: 70, delay: 1.2, duration: 4.8 },
    { left: 90, top: 40, delay: 0.3, duration: 3.9 },
    { left: 40, top: 10, delay: 1.8, duration: 4.6 },
    { left: 60, top: 90, delay: 0.7, duration: 5.3 },
    { left: 15, top: 50, delay: 1.3, duration: 4.1 },
    { left: 85, top: 25, delay: 0.9, duration: 4.8 },
    { left: 25, top: 85, delay: 1.6, duration: 5.0 },
    { left: 75, top: 55, delay: 0.4, duration: 4.7 },
    { left: 35, top: 35, delay: 1.1, duration: 5.1 },
    { left: 65, top: 65, delay: 0.6, duration: 4.9 },
    { left: 45, top: 5, delay: 1.4, duration: 4.5 },
    { left: 55, top: 45, delay: 0.2, duration: 5.2 },
    { left: 5, top: 75, delay: 1.7, duration: 4.6 },
    { left: 95, top: 95, delay: 0.1, duration: 4.8 },
    { left: 12, top: 40, delay: 1.9, duration: 5.0 },
  ];

  return (
    <motion.div
      className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-50 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Ambient Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Tech Particles */}
      <div className="absolute inset-0">
        {isClient &&
          particlePositions.map((pos, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                width: i % 3 === 0 ? "4px" : "2px",
                height: i % 3 === 0 ? "4px" : "2px",
                backgroundColor: i % 2 === 0 ? "#A855F7" : "#3B82F6",
                boxShadow: `0 0 ${i % 3 === 0 ? "10px" : "0px"} ${
                  i % 2 === 0 ? "#A855F7" : "#3B82F6"
                }`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: pos.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: pos.delay,
              }}
            />
          ))}
      </div>

      {/* Glass Card */}
      <motion.div
        className="relative z-10 p-8 md:p-12 rounded-2xl border border-white/5 bg-black/30 backdrop-blur-sm shadow-2xl max-w-4xl w-full mx-4"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <div className="flex flex-col items-center text-center">
          <motion.div
            className="relative mb-8"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 bg-purple-600/30 blur-2xl rounded-full scale-150" />
            <Brain className="relative w-24 h-24 text-white drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

            <motion.div
              className="absolute -right-8 -top-4 text-cyan-400 opacity-60"
              animate={{ y: [0, 15, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Cpu className="w-6 h-6" />
            </motion.div>
            <motion.div
              className="absolute -left-8 bottom-0 text-purple-400 opacity-60"
              animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Code2 className="w-6 h-6" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white drop-shadow-lg">
              {title}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-2xl text-purple-200/80 mb-8 max-w-2xl font-light"
          >
            {subtitle}
          </motion.p>

          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-8" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/20 border border-purple-500/20 text-purple-200/90 text-sm mb-10"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>AI Engineer & Full Stack Developer</span>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnter}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />

            <div className="relative flex items-center gap-3 text-white font-semibold tracking-wide">
              {buttonText}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>

            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
