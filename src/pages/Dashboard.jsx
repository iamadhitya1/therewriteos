import React from "react";
import { Activity, Zap, ExternalLink, Wrench, Code2, Trophy, ArrowRight } from "lucide-react";
import TerminalCard from "@/components/rewrite/TerminalCard";
import TypingAnimation from "@/components/rewrite/TypingAnimation";
import TechMarquee from "@/components/rewrite/TechMarquee";
import { motion } from "framer-motion";
import { getStreak } from "@/utils/streak";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

export default function Dashboard() {
  const { user } = useUser();
  const uid = user?.id;

  const { count: streak, bestStreak, earnedToday } = getStreak(uid);

  // Real stats from localStorage — keyed by user id
  const winsCount = (() => {
    const saved = localStorage.getItem(uid ? `rewrite_wins_${uid}` : 'rewrite_wins');
    return saved ? JSON.parse(saved).length : 0;
  })();

  const journalCount = (() => {
    const saved = localStorage.getItem(uid ? `rewrite_journal_${uid}` : 'rewrite_journal');
    return saved ? JSON.parse(saved).length : 0;
  })();

  const steps = [
    {
      step: "01",
      icon: Wrench,
      title: "DIAGNOSE + FIX",
      description: "Pick the mental block that's slowing you down. Each one comes with a built-in interactive tool — click it and apply the fix right now.",
      cta: "Open Toolkit",
      href: "/toolkit",
      color: "text-[#39FF14]",
      border: "border-[#39FF14]/30 hover:border-[#39FF14]/70",
    },
    {
      step: "02",
      icon: Code2,
      title: "JOURNAL + LOG WINS",
      description: "Write down the negative thought that's looping in your head. Then log even the small wins. Both break the cycle.",
      cta: "Open Journal",
      href: "/journal",
      color: "text-blue-400",
      border: "border-blue-500/30 hover:border-blue-500/60",
    },
    {
      step: "03",
      icon: Trophy,
      title: "BUILD YOUR STREAK",
      description: "Every time you use a tool, write a journal entry, or log a win — your streak grows. Consistency is the only cheat code.",
      cta: earnedToday ? "Streak Earned Today ✓" : "Start Today →",
      href: "/toolkit",
      color: "text-orange-400",
      border: "border-orange-500/30 hover:border-orange-500/60",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#E0E0E0]">
      <div className="scanline fixed inset-0 pointer-events-none z-50" />

      {/* Hero */}
      <div className="relative pt-24 pb-20 px-6 lg:px-12 border-b border-[#222] bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a] to-black">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs lg:text-sm text-[#39FF14] mb-4 tracking-[0.3em] uppercase font-medium">
            REWRITE_OS v1.0.0 — DEBUG YOUR LIFE
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none mb-8">
            <TypingAnimation
              text="Master Your Mindset. Break Blocks. Ship Yourself."
              speed={30}
              className="bg-gradient-to-r from-[#39FF14] via-[#00ff9d] to-[#39FF14] bg-clip-text text-transparent"
            />
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-[#aaa] max-w-4xl mx-auto mb-12 leading-relaxed">
            Identify mental bugs. Apply daily tools. Build consistency streaks. Become the best version of yourself.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-lg mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/toolkit"
                className="flex items-center justify-center gap-4 px-10 py-6 bg-[#39FF14] text-black font-bold text-xl rounded-xl shadow-[0_0_40px_rgba(57,255,20,0.6)] hover:shadow-[0_0_60px_rgba(57,255,20,0.8)] transition-all"
              >
                <Zap className="w-8 h-8" />
                START YOUR REWRITE
              </Link>
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="https://rewritelabs.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-4 px-10 py-6 bg-[#1a1a1a] border border-[#39FF14]/40 text-[#39FF14] font-bold text-xl rounded-xl hover:border-[#39FF14]/80 hover:bg-[#222] transition-all"
            >
              Rewrite Labs HQ
              <ExternalLink className="w-6 h-6" />
            </motion.a>
          </div>
        </div>
      </div>

      <TechMarquee />

      {/* Main content */}
      <div className="px-6 lg:px-12 py-12 lg:py-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

          {/* Streak Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-1"
          >
            <TerminalCard title="STREAK_TRACKER" className="h-full">
              <div className="text-center py-12 lg:py-16">
                <p className="text-sm lg:text-base text-[#888] mb-4 uppercase tracking-wider">CURRENT STREAK</p>
                <div className="text-9xl lg:text-[10rem] font-black text-[#39FF14] mb-4 leading-none">
                  {streak}
                </div>
                <p className="text-xl lg:text-2xl text-[#aaa] mb-10">days consistent</p>

                {earnedToday ? (
                  <div className="w-full flex items-center justify-center gap-4 px-10 py-6 border-2 border-[#39FF14] text-[#39FF14] font-bold text-xl rounded-xl shadow-[0_0_30px_rgba(57,255,20,0.4)]">
                    <Activity className="w-8 h-8" />
                    STREAK EARNED TODAY ✓
                  </div>
                ) : (
                  <Link to="/toolkit">
                    <motion.div
                      whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(57,255,20,0.6)" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-4 px-10 py-6 bg-[#39FF14] text-black font-bold text-xl lg:text-2xl rounded-xl shadow-[0_0_40px_rgba(57,255,20,0.5)] transition-all cursor-pointer"
                    >
                      <Zap className="w-8 h-8 lg:w-10 lg:h-10" />
                      USE A TOOL TODAY
                    </motion.div>
                  </Link>
                )}

                <p className="text-xs text-[#555] mt-4 leading-relaxed">
                  {earnedToday
                    ? "Come back tomorrow to keep the streak alive."
                    : "Your streak grows when you actually use a tool."}
                </p>
              </div>

              <div className="mt-4 pt-8 border-t border-[#333] grid grid-cols-2 gap-6 text-center">
                <div className="p-6 bg-[#0f0f0f] border border-[#222] rounded-lg">
                  <p className="text-sm text-[#888] mb-2">BEST STREAK</p>
                  <p className="text-4xl lg:text-5xl font-black text-[#39FF14]">{bestStreak}</p>
                </div>
                <div className="p-6 bg-[#0f0f0f] border border-[#222] rounded-lg">
                  <p className="text-sm text-[#888] mb-2">STATUS</p>
                  <p className="text-2xl lg:text-3xl font-black text-[#39FF14]">
                    {earnedToday ? "ACTIVE" : "WAITING"}
                  </p>
                </div>
              </div>
            </TerminalCard>
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="lg:col-span-2"
          >
            <TerminalCard title="HOW_IT_WORKS.md" className="h-full">
              <div className="mb-8">
                <p className="text-sm lg:text-base text-[#888] mb-3 uppercase tracking-wider">
                  // YOUR REWRITE PROTOCOL — 3 STEPS
                </p>
                <p className="text-lg lg:text-xl text-[#ccc]">
                  Not a motivational app. A practical system.
                </p>
              </div>

              <div className="space-y-5">
                {steps.map((s, index) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.15, duration: 0.6 }}
                    >
                      <Link to={s.href}>
                        <div className={`p-6 bg-[#0f0f0f] border ${s.border} rounded-xl transition-all group cursor-pointer`}>
                          <div className="flex items-start gap-5">
                            <div className="flex-shrink-0">
                              <span className={`text-xs font-mono ${s.color} block mb-2`}>{s.step}</span>
                              <div className={`w-12 h-12 border border-[#333] rounded-lg flex items-center justify-center ${s.color} group-hover:border-current transition-colors`}>
                                <Icon className="w-6 h-6" />
                              </div>
                            </div>
                            <div className="flex-1">
                              <h3 className={`text-lg font-bold mb-2 ${s.color}`}>{s.title}</h3>
                              <p className="text-sm text-[#aaa] leading-relaxed mb-4">{s.description}</p>
                              <span className={`text-sm font-semibold ${s.color} flex items-center gap-2`}>
                                {s.cta} <ArrowRight className="w-4 h-4" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </TerminalCard>
          </motion.div>
        </div>

        {/* Real Stats — pulled from localStorage, all dynamic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto"
        >
          {[
            { label: "TOOLS AVAILABLE", value: "6", icon: "🛠️", note: "ready to use" },
            { label: "CURRENT STREAK", value: String(streak), icon: "🔥", note: "days" },
            { label: "WINS LOGGED", value: String(winsCount), icon: "🏆", note: "recorded" },
            { label: "JOURNAL ENTRIES", value: String(journalCount), icon: "📝", note: "written" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-[#121212] border border-[#333] rounded-xl hover:border-[#39FF14]/60 transition-all text-center shadow-lg"
            >
              <div className="text-5xl lg:text-6xl mb-4">{stat.icon}</div>
              <p className="text-sm lg:text-base text-[#888] mb-2 uppercase tracking-wider">{stat.label}</p>
              <p className="text-4xl lg:text-5xl font-black text-[#39FF14]">{stat.value}</p>
              <p className="text-xs text-[#555] mt-2">{stat.note}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
