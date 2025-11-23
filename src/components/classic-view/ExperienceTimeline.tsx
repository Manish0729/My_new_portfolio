'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Experience
          </h2>
          <p className="text-lg text-purple-200/70">
            My journey in AI/ML and software development
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Laser Beam Line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500 via-purple-900 to-transparent shadow-[0_0_10px_#a855f7]"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative mb-12 pl-20"
            >
              {/* Pulsing Dot */}
              <div className="absolute left-[26px] top-2 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_15px_#a855f7] border-4 border-[#050505] z-10">
                <div className="absolute inset-0 rounded-full bg-purple-500 animate-ping opacity-75"></div>
              </div>

              {/* Glass Card Container */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">
                    {exp.title}
                  </h3>
                  <span className="text-sm font-medium px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/20">
                    {exp.date}
                  </span>
                </div>
                
                <h4 className="text-lg text-purple-400 mb-3 font-medium">
                  {exp.company}
                </h4>
                
                <p className="leading-relaxed text-gray-300/90">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
