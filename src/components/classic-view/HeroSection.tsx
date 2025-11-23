"use client";

import { motion } from "framer-motion";
import { Download, Github, Linkedin, Code } from "lucide-react";
import { profile } from "@/data";

export default function HeroSection() {
	return (
		<section
			id="home"
			className="h-screen w-full relative flex items-center justify-center overflow-hidden"
		>
			{/* Ambient Background Glow */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] -z-10" />

			<div className="relative z-20 text-center max-w-6xl mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className="space-y-8"
				>
					{/* Glowing Name */}
					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2, duration: 0.8 }}
						className="text-5xl md:text-7xl font-bold tracking-tight"
					>
						<span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
							{profile.name}
						</span>
					</motion.h1>

					{/* Subtitle with glow */}
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4, duration: 0.8 }}
						className="text-xl md:text-2xl font-medium text-purple-100/90 drop-shadow-lg"
					>
						{profile.title}
					</motion.p>

					{/* Bio */}
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.6, duration: 0.8 }}
						className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-300/90"
					>
						{profile.bio}
					</motion.p>

					{/* Buttons - Modern Glass Style */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.8, duration: 0.8 }}
						className="flex flex-wrap justify-center gap-4"
					>
						<a
							href="/resume/Manish_Kumar_Resume.pdf"
							download="Manish_Kumar_Resume.pdf"
							className="flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]"
						>
							<Download className="w-4 h-4" />
							Download Resume
						</a>
						
						<a
							href={profile.github}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-purple-500/50"
						>
							<Github className="w-4 h-4" />
							GitHub
						</a>
						
						<a
							href={profile.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0077b5] hover:bg-[#006396] text-white shadow-lg transition-all duration-300 hover:scale-105"
						>
							<Linkedin className="w-4 h-4" />
							LinkedIn
						</a>
						
						<a
							href={profile.hackerrank}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2EC866]/10 border border-[#2EC866]/20 text-[#2EC866] hover:bg-[#2EC866]/20 transition-all duration-300 hover:scale-105"
						>
							<div className="w-4 h-4 bg-white rounded flex items-center justify-center">
								<span className="text-green-600 text-xs font-bold">HR</span>
							</div>
							HackerRank
						</a>
						
						{profile.leetcode && (
							<a
								href={profile.leetcode}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FFA116]/10 border border-[#FFA116]/20 text-[#FFA116] hover:bg-[#FFA116]/20 transition-all duration-300 hover:scale-105"
							>
								<Code className="w-4 h-4" />
								LeetCode
							</a>
						)}
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 1, duration: 0.8 }}
						className="pt-8"
					>
						<div className="text-base text-purple-200/60 tracking-widest uppercase text-sm">
							📍 {profile.location}
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
