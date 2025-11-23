'use client';

import { motion } from 'framer-motion';
import { skills } from '@/data';
import { useState } from 'react';

export default function SkillsSection() {
  // --- DATA REPAIR LOGIC ---
  let skillsByCategory: Record<string, any[]> = {};
  if (Array.isArray(skills)) {
    skills.forEach((skill: any) => {
      const category = skill.category || skill.type || "Technologies"; 
      if (!skillsByCategory[category]) skillsByCategory[category] = [];
      skillsByCategory[category].push(skill);
    });
  } else if (typeof skills === 'object' && skills !== null) {
    Object.entries(skills).forEach(([key, value]) => {
      if (Array.isArray(value)) skillsByCategory[key] = value;
    });
  }

  // --- MAGIC ICON FETCHER ---
  const getIconUrl = (name: string) => {
    const cleanName = name.toLowerCase().replace(/\./g, '').replace(/\s/g, '');
    
    // Special Mappings for tricky names
    const iconMap: Record<string, string> = {
      'c++': 'cplusplus',
      'c#': 'csharp',
      'net': 'dotnetcore',
      'react': 'react',
      'reactjs': 'react',
      'node': 'nodejs',
      'nodejs': 'nodejs',
      'express': 'express',
      'expressjs': 'express',
      'nextjs': 'nextjs',
      'tailwind': 'tailwindcss',
      'mongo': 'mongodb',
      'mongodb': 'mongodb',
      'postgre': 'postgresql',
      'postgresql': 'postgresql',
      'aws': 'amazonwebservices',
      'docker': 'docker',
      'git': 'git',
      'python': 'python',
      'tensorflow': 'tensorflow',
      'pytorch': 'pytorch',
      'opencv': 'opencv',
      'pandas': 'pandas',
      'numpy': 'numpy',
      'scikitlearn': 'scikitlearn',
      'java': 'java',
      'javascript': 'javascript',
      'typescript': 'typescript',
      'html': 'html5',
      'css': 'css3',
      'yolo': 'opencv', // YOLO ka icon nahi hota, OpenCV use karenge fallback
      'yolov5': 'opencv',
      'fastapi': 'fastapi'
    };

    const slug = iconMap[cleanName] || cleanName;
    return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg`;
  };

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Technical <span className="text-purple-400">Arsenal</span>
          </h2>
        </motion.div>

        {Object.entries(skillsByCategory).map(([category, items]) => {
          if (!Array.isArray(items) || items.length === 0) return null;

          return (
            <div key={category} className="mb-12 last:mb-0">
              <h3 className="text-xl font-semibold text-purple-200 mb-6 flex items-center gap-3 uppercase tracking-wider">
                <span className="w-8 h-[2px] bg-purple-500"></span>
                {category}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {items.map((skill: any, index: number) => (
                  <SkillCard key={index} skill={skill} getIconUrl={getIconUrl} index={index} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// --- INDIVIDUAL CARD COMPONENT (Handles Error) ---
function SkillCard({ skill, getIconUrl, index }: any) {
  const [imgError, setImgError] = useState(false);
  const iconUrl = getIconUrl(skill.name);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative p-4 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center gap-3"
    >
      <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />
      
      <div className="relative z-10 p-3 rounded-lg bg-white/5 group-hover:bg-purple-500/10 transition-colors h-16 w-16 flex items-center justify-center">
        {!imgError ? (
          <img 
            src={iconUrl} 
            alt={skill.name} 
            className="w-full h-full object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          // Fallback Text if CDN fails
          <span className="text-2xl font-bold text-purple-500">
            {skill.name.charAt(0)}
          </span>
        )}
      </div>

      <span className="relative z-10 text-sm font-medium text-gray-300 group-hover:text-white text-center">
        {skill.name}
      </span>
    </motion.div>
  );
}
