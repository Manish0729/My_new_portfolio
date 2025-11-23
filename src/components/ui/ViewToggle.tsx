'use client';

import { motion } from 'framer-motion';
import { Layout, MonitorPlay } from 'lucide-react';
import Link from 'next/link';

interface ViewToggleProps {
  viewMode: 'classic' | 'interactive';
  showSwitchToInteractive?: boolean;
}

export default function ViewToggle({ viewMode, showSwitchToInteractive }: ViewToggleProps) {
  // Only show the toggle if explicitly requested
  if (!showSwitchToInteractive && viewMode === 'classic') return null;

  const targetLink = viewMode === 'classic' ? '/synaptic-entry' : '/classic';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      // Positioned away from the very edge so it isn't cut off
      className="fixed top-24 left-8 z-50"
    >
      <Link href={targetLink}>
        <button className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-lg">
          {viewMode === 'classic' ? (
            <>
              <MonitorPlay className="w-4 h-4 text-purple-400 group-hover:text-purple-300" />
              <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                Switch to Interactive View
              </span>
            </>
          ) : (
            <>
              <Layout className="w-4 h-4 text-purple-400 group-hover:text-purple-300" />
              <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                Switch to Classic View
              </span>
            </>
          )}
        </button>
      </Link>
    </motion.div>
  );
}
