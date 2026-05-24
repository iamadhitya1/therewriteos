import React, { useState } from "react";
import { 
  Wrench, 
  Timer, 
  Wind, 
  Shuffle, 
  Shield, 
  Trophy, 
  Compass,
  ChevronRight
} from "lucide-react";
import TerminalCard from "@/components/rewrite/TerminalCard";
import BugModal from "@/components/rewrite/BugModal";
import { motion } from "framer-motion";

export default function PatchConsole() {
  const [selectedPatch, setSelectedPatch] = useState(null);

  const patches = [
    {
      id: "perfectionism",
      icon: Timer,
      name: "The 'Ship It' Timer",
      description: "A 60-minute countdown to force you to finish and share your work, ignoring the urge to make it perfect.",
      command: "./start_timer --focus=true",
      color: "text-blue-400"
    },
    {
      id: "burnout",
      icon: Wind,
      name: "Reset Routine",
      description: "A guided breathing and physical reset protocol to lower stress and restore your energy levels.",
      command: "./initiate_reset --mode=calm",
      color: "text-cyan-400"
    },
    {
      id: "tutorial",
      icon: Shuffle,
      name: "Action Prompt",
      description: "A generator that gives you a tiny, actionable task so you can stop reading and start doing.",
      command: "./generate_task --size=micro",
      color: "text-yellow-400"
    },
    {
      id: "boundaries",
      icon: Shield,
      name: "Boundary Scripts",
      description: "Pre-written, polite templates you can use to say 'no' to distractions from work, friends, or family.",
      command: "./load_scripts --type=boundaries",
      color: "text-purple-400"
    },
    {
      id: "imposter",
      icon: Trophy,
      name: "Victory Log",
      description: "A dedicated space to document your daily wins and positive feedback to silence self-doubt.",
      command: "./record_win --save=permanent",
      color: "text-green-400"
    },
    {
      id: "purpose",
      icon: Compass,
      name: "Clarity Exercise",
      description: "Deep reflection prompts designed to help you reconnect with your core values and realign your goals.",
      command: "./find_clarity --focus=values",
      color: "text-orange-400"
    }
  ];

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
            <Wrench className="w-7 h-7 lg:w-8 lg:h-8 text-[#39FF14]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-5xl font-black text-[#E0E0E0] tracking-tight">
              SOLUTION CONSOLE
            </h1>
            <p className="text-xs lg:text-sm text-[#888] uppercase tracking-widest mt-2">
              INTERACTIVE GROWTH TOOLS v1.0
            </p>
          </div>
        </div>

        <p className="text-base lg:text-lg text-[#aaa] max-w-3xl mx-auto leading-relaxed">
          Your active toolkit for patching mental roadblocks.<br />
          Select any protocol below to apply the fix.
        </p>
      </motion.div>

      {/* Terminal Interface – centered */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 mb-12">
        <TerminalCard title="tool_selector.sh">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-mono text-sm lg:text-base space-y-2 p-6"
          >
            <p><span className="text-[#39FF14]">$</span> rewrite-os --list-tools</p>
            <p className="text-[#888]">Fetching available growth frameworks...</p>
            <p className="text-[#888]">Found: <span className="text-[#39FF14]">6 tools ready for use</span></p>
            <p className="text-[#39FF14]">$ _<span className="cursor-blink">|</span></p>
          </motion.div>
        </TerminalCard>
      </div>

      {/* Patch Grid – centered, responsive, animated */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {patches.map((patch, index) => (
            <motion.button
              key={patch.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(57,255,20,0.15)" }}
              onClick={() => setSelectedPatch(patch.id)}
              className="w-full text-left bg-[#121212] border border-[#333] p-6 lg:p-8 rounded-xl hover:border-[#39FF14]/60 hover:bg-[#1a1a1a] transition-all group"
            >
              <div className="flex items-start gap-5">
                <div className={`w-14 h-14 lg:w-16 lg:h-16 border border-[#333] flex items-center justify-center ${patch.color} group-hover:border-[#39FF14]/70 transition-colors rounded-md`}>
                  <patch.icon className="w-7 h-7 lg:w-8 lg:h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg lg:text-xl font-semibold text-[#E0E0E0] mb-2 flex items-center gap-2">
                    {patch.name}
                    <ChevronRight className="w-5 h-5 text-[#39FF14] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm lg:text-base text-[#888] leading-relaxed mb-4">
                    {patch.description}
                  </p>
                  <div className="p-3 bg-[#0a0a0a] border border-[#333] inline-block rounded">
                    <code className="text-xs lg:text-sm text-[#39FF14] font-mono">
                      {patch.command}
                    </code>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal */}
      <BugModal
        bugType={selectedPatch}
        isOpen={!!selectedPatch}
        onClose={() => setSelectedPatch(null)}
      />

      {/* Quick Tips – centered grid */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            { label: "Best For Focus", patch: "The 'Ship It' Timer", tip: "When you're stuck overthinking" },
            { label: "Best For Stress", patch: "Reset Routine", tip: "When you feel overwhelmed" },
            { label: "Best For Growth", patch: "Victory Log", tip: "When self-doubt creeps in" },
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
              className="p-6 lg:p-8 bg-[#121212] border border-[#333] rounded-xl hover:border-[#39FF14]/50 transition-all text-center"
            >
              <p className="text-xs lg:text-sm text-[#888] uppercase tracking-wider mb-2">{item.label}</p>
              <p className="text-base lg:text-lg font-bold text-[#E0E0E0] mb-2">{item.patch}</p>
              <p className="text-sm lg:text-base text-[#aaa]">{item.tip}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}