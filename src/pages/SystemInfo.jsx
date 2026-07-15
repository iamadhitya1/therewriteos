import React from "react";
import { Link } from "react-router-dom";
import {
  Info,
  ExternalLink,
  BookOpen,
  Cpu,
  Code,
  Award
} from "lucide-react";
import TerminalCard from "@/components/rewrite/TerminalCard";
import { motion } from "framer-motion";

export default function SystemInfo() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#E0E0E0] pb-20">
      {/* Scanline overlay */}
      <div className="scanline fixed inset-0 pointer-events-none z-50" />

      {/* Header – centered & premium */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 px-6 lg:px-12 border-b border-[#222]"
      >
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-14 h-14 lg:w-16 lg:h-16 bg-[#39FF14]/10 border-2 border-[#39FF14] rounded-full flex items-center justify-center">
            <Info className="w-7 h-7 lg:w-8 lg:h-8 text-[#39FF14]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-5xl font-black text-[#E0E0E0] tracking-tight">
              SYSTEM INFO
            </h1>
            <p className="text-xs lg:text-sm text-[#888] uppercase tracking-widest mt-2">
              PLATFORM OVERVIEW v1.0
            </p>
          </div>
        </div>

        <p className="text-base lg:text-lg text-[#aaa] max-w-3xl mx-auto leading-relaxed">
          The Rewrite OS is built to help you debug your mindset, patch mental blocks, and ship a better version of yourself.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <a
            href="mailto:rewritelabshq@gmail.com?subject=Rewrite%20OS%20Support"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#39FF14]/50 text-[#39FF14] text-xs font-bold uppercase tracking-widest hover:bg-[#39FF14]/10 transition-all"
          >
            Contact Support
          </a>
          <Link
            to="/legal"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#333] text-[#888] text-xs font-bold uppercase tracking-widest hover:border-[#39FF14]/50 hover:text-[#39FF14] transition-all"
          >
            Privacy &amp; Terms
          </Link>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Founder Profile – with your photo */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <TerminalCard title="about_founder">
              <div className="flex flex-col items-center text-center mb-8">
                {/* Your photo in the circle */}
                <motion.div 
                  whileHover={{ scale: 1.08, boxShadow: "0 0 40px rgba(57,255,20,0.4)" }}
                  className="w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-[#39FF14]/60 mb-6 transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                >
                  <img 
                    src="/adhitya-portrait.png"  // ← public folder path (no import needed)
                    alt="M. Adhitya"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/128/39FF14/000000?text=M"; // fallback circle with "M"
                    }}
                  />
                </motion.div>

                <h2 className="text-3xl lg:text-4xl font-black text-white mb-2">M. Adhitya</h2>
                <p className="text-lg lg:text-xl text-[#aaa] mb-6">Creator of Rewrite OS</p>

                <p className="text-base lg:text-lg text-gray-300 max-w-xl leading-relaxed mb-8">
                  Tech creator and AI Researcher treating personal growth like an engineering problem. Helping you overcome mental blocks, one patch at a time.
                </p>

                {/* Badges – glowing on hover */}
                <div className="flex flex-wrap gap-3 lg:gap-4 justify-center mb-10">
                  <motion.span 
                    whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(57,255,20,0.4)" }}
                    className="px-5 py-2 bg-[#39FF14]/10 border border-[#39FF14]/50 text-[#39FF14] text-sm lg:text-base rounded-full flex items-center gap-2 transition-all duration-300"
                  >
                    <Cpu className="w-5 h-5" /> AI Engineer
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(57,255,20,0.4)" }}
                    className="px-5 py-2 bg-blue-500/10 border border-blue-500/50 text-blue-400 text-sm lg:text-base rounded-full flex items-center gap-2 transition-all duration-300"
                  >
                    <Award className="w-5 h-5" /> Microsoft Certified
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(57,255,20,0.4)" }}
                    className="px-5 py-2 bg-purple-500/10 border border-purple-500/50 text-purple-400 text-sm lg:text-base rounded-full flex items-center gap-2 transition-all duration-300"
                  >
                    <Code className="w-5 h-5" /> Full Stack Dev
                  </motion.span>
                </div>

                {/* CTA – bigger, glowing */}
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(57,255,20,0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  href="https://topmate.io/m_adhitya/1868094"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-sm flex items-center justify-center gap-4 px-10 py-6 bg-[#39FF14] text-black font-bold text-xl rounded-xl shadow-[0_0_40px_rgba(57,255,20,0.6)] hover:shadow-[0_0_60px_rgba(57,255,20,0.8)] transition-all"
                >
                  <BookOpen className="w-7 h-7" />
                  GET THE REWRITE MANUAL
                  <ExternalLink className="w-6 h-6" />
                </motion.a>
              </div>
            </TerminalCard>
          </motion.div>

          {/* Right Column – Platform Details + Philosophy */}
          <div className="space-y-8 lg:space-y-12">
            {/* Platform Specs */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <TerminalCard title="platform_details.txt">
                <div className="font-mono text-sm lg:text-base space-y-3">
                  {[
                    { key: "VERSION", value: "1.0.0" },
                    { key: "STATUS", value: "ONLINE" },
                    { key: "DATA PRIVACY", value: "STORED LOCALLY" },
                    { key: "SOLUTIONS", value: "6 AVAILABLE" },
                    { key: "ACCESS", value: "FREE FOR ALL" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between py-3 border-b border-[#333] last:border-none">
                      <span className="text-[#888]">{item.key}</span>
                      <span className="text-[#39FF14] font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </TerminalCard>
            </motion.div>

            {/* Philosophy */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <TerminalCard title="philosophy.md">
                <div className="space-y-6">
                  <div className="p-6 lg:p-8 bg-[#121212] border-l-4 border-[#39FF14] rounded-r-xl">
                    <p className="text-lg lg:text-xl text-[#E0E0E0] leading-relaxed italic">
                      "Your mind is the most powerful system you'll ever operate. 
                      It's time you learned to master it."
                    </p>
                  </div>

                  <div className="space-y-4 text-base lg:text-lg text-[#aaa]">
                    <p className="flex items-start gap-3">
                      <span className="text-[#39FF14] text-xl">→</span>
                      Treat challenges as opportunities for growth
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-[#39FF14] text-xl">→</span>
                      Take action, learn from mistakes, keep moving forward
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-[#39FF14] text-xl">→</span>
                      Track your progress (especially your wins)
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-[#39FF14] text-xl">→</span>
                      Your mindset and habits can always be rewritten
                    </p>
                  </div>
                </div>
              </TerminalCard>
            </motion.div>

            {/* Credits */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="p-6 lg:p-8 bg-[#121212] border border-[#333] rounded-xl text-center"
            >
              <p className="text-sm lg:text-base text-[#888]">
                Built with 🤖 to help you engineer a better you.<br />
                <span className="text-[#39FF14] font-medium block mt-3">
                  Rewrite Labs © 2026
                </span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}