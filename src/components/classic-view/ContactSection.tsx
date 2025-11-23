'use client';

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Mail, MapPin, Download, UserPlus, Check, Loader2 } from 'lucide-react'; // Added Check, Loader2, etc.
import { profile } from '@/data';
import GlobeScene from './GlobeScene'; // Your Globe Scene import is preserved

// ⚠️ STEP 1: REPLACE THESE PLACEHOLDERS WITH YOUR ACTUAL KEYS ⚠️
const SERVICE_ID = 'service_7t1c5mn'; 
const TEMPLATE_ID = 'template_pnwcwas';
const PUBLIC_KEY = 'uS4-qIEhb-7JqVJu1';
// -----------------------------------------------------------------

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>('idle');

  // --- FORM SUBMISSION LOGIC (Replaces the fake delay) ---
  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    setStatus('sending');

    if (formRef.current) {
      try {
        await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
        
        setStatus('success');
        formRef.current.reset(); // Clear fields
        
        // Reset button state after 3 seconds for the animation to complete
        setTimeout(() => {
          setStatus('idle');
        }, 3000);

      } catch (error) {
        setStatus('error');
        alert("Failed to send message. Please check your keys and console for errors.");
        
        // Reset button state after 3 seconds on error
        setTimeout(() => {
          setStatus('idle');
        }, 3000);
      }
    }
  };
  
  // --- BUTTON STATE DEFINITIONS ---
  const buttonContent = {
    idle: { text: 'Send Message', icon: Send, color: 'bg-gradient-to-r from-purple-600 to-blue-600' },
    sending: { text: 'Sending...', icon: Loader2, color: 'bg-gray-500' },
    success: { text: 'Sent Successfully!', icon: Check, color: 'bg-green-500' },
    error: { text: 'Failed!', icon: Send, color: 'bg-red-600' },
  };

  const CurrentIcon = buttonContent[status].icon;

  return (
    <section id="contact" className="py-24 px-4 relative min-h-[800px] flex items-center overflow-hidden">
      
      {/* --- 1. THE ROTATING GLOBE (PRESERVED - YOUR CODE IS SAFE HERE) --- */}
      <div className="absolute right-[-100px] lg:right-[-50px] top-1/2 -translate-y-1/2 w-[750px] h-[750px] opacity-70 pointer-events-none z-0">
        <GlobeScene />
      </div>

      {/* Background Glow (PRESERVED) */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          {/* --- LEFT SIDE (Info) --- */}
          <div className="space-y-8">
            {/* Preserved Info Blocks and Styling */}
            
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                Let&apos;s work <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                  together.
                </span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                Have a project in mind? Let&apos;s combine your vision with my AI & Full-Stack expertise.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm w-fit hover:bg-white/10 transition-colors">
                <div className="p-3 rounded-lg bg-purple-500/20 text-purple-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email me at</p>
                  <a href={`mailto:${profile.email}`} className="text-white font-medium hover:text-purple-400 transition-colors">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm w-fit hover:bg-white/10 transition-colors">
                <div className="p-3 rounded-lg bg-blue-500/20 text-blue-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Based in</p>
                  <p className="text-white font-medium">Delhi, India</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="/resume/Manish_Kumar_Resume.pdf" 
                download 
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-900/20 transition-all hover:scale-105"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
              
              <a
                href="/contact.vcf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all hover:scale-105"
              >
                <UserPlus className="w-4 h-4" /> Download vCard
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <SocialButton icon={<Github />} href={profile.github} />
              <SocialButton icon={<Linkedin />} href={profile.linkedin} />
            </div>
          </div>

          {/* --- RIGHT SIDE: FORM --- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glass Form Container */}
            <div className="p-8 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              
              {/* Subtle Form Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10" />

              {/* Added ref={formRef} and onSubmit={sendEmail} */}
              <form ref={formRef} onSubmit={sendEmail} className="space-y-5 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Name</label>
                  {/* Added name="name" */}
                  <input type="text" name="name" placeholder="John Doe" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
                   {/* Added name="email" */}
                  <input type="email" name="email" placeholder="john@example.com" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Message</label>
                   {/* Added name="message" */}
                  <textarea name="message" rows={4} placeholder="Hey, I have an AI project..." required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none placeholder:text-gray-600" />
                </div>
                
                {/* Replaced static button with dynamic motion.button */}
                <motion.button
                  type="submit"
                  disabled={status === 'sending' || status === 'success'}
                  className={`w-full py-4 rounded-xl font-bold transition-transform flex items-center justify-center gap-2 group shadow-lg shadow-purple-500/20 
                    ${status === 'sending' && 'bg-gray-500 cursor-not-allowed'}
                    ${status === 'success' && 'bg-green-600 shadow-green-500/30'}
                    ${status === 'error' && 'bg-red-600 shadow-red-500/30'}
                    ${status === 'idle' && 'bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-[1.02]'}
                  `}
                >
                  <motion.div
                    key={status}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3"
                  >
                    {status === 'sending' && <Loader2 className="w-5 h-5 animate-spin" />}
                    {status === 'success' && <Check className="w-5 h-5" />}
                    {(status === 'idle' || status === 'error') && <CurrentIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    {buttonContent[status].text}
                  </motion.div>
                </motion.button>
                
              </form>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

function SocialButton({ icon, href }: { icon: any, href: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all"
    >
      {icon}
    </a>
  );
}