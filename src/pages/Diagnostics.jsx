import React, { useState } from "react";
import {
  AlertTriangle,
  BatteryLow,
  ShieldAlert,
  Lock,
  Zap,
  Database,
  Wrench,
  Timer,
  Wind,
  Shuffle,
  Shield,
  Trophy,
  Compass,
  ChevronRight,
} from "lucide-react";
import TerminalCard from "@/components/rewrite/TerminalCard";
import BugModal from "@/components/rewrite/BugModal";
import { motion } from "framer-motion";

const tools = [
  {
    id: "perfectionism",
    bugIcon: ShieldAlert,
    code: "ERR_INFINITE_LOOP",
    title: "Perfectionism",
    description: "Obsessing over perfect results. Fear of failure preventing you from starting or finishing.",
    fixIcon: Timer,
    fixName: "Ship It Timer",
    fixDesc: "60-min countdown — finish and ship, imperfect and proud.",
    fixColor: "text-blue-400",
  },
  {
    id: "burnout",
    bugIcon: BatteryLow,
    code: "ERR_SYSTEM_OVERHEAT",
    title: "Severe Burnout",
    description: "Pushing beyond your limits. Energy depleted. System needs a hard reset.",
    fixIcon: Wind,
    fixName: "Reset Routine",
    fixDesc: "Guided breathing protocol to lower stress and restore clarity.",
    fixColor: "text-cyan-400",
  },
  {
    id: "tutorial",
    bugIcon: AlertTriangle,
    code: "ERR_TUTORIAL_HELL",
    title: "Stuck in Learning",
    description: "Endless consumption with zero action. Watching tutorials instead of building.",
    fixIcon: Shuffle,
    fixName: "Action Prompt",
    fixDesc: "A micro-action generator — stop reading, start doing.",
    fixColor: "text-yellow-400",
  },
  {
    id: "boundaries",
    bugIcon: Lock,
    code: "ERR_FIREWALL_BREACH",
    title: "Poor Boundaries",
    description: "Letting others drain your time and energy. Struggling to protect your focus.",
    fixIcon: Shield,
    fixName: "Boundary Scripts",
    fixDesc: "Ready-to-use scripts to say no — at work, social, and home.",
    fixColor: "text-purple-400",
  },
  {
    id: "imposter",
    bugIcon: Zap,
    code: "ERR_IDENTITY_MISMATCH",
    title: "Imposter Syndrome",
    description: "Feeling like a fraud despite real skills. Self-doubt winning over evidence.",
    fixIcon: Trophy,
    fixName: "Victory Log",
    fixDesc: "Document your wins. Imposter syndrome can't survive written evidence.",
    fixColor: "text-green-400",
  },
  {
    id: "purpose",
    bugIcon: Database,
    code: "ERR_LEGACY_MODE",
    title: "Lack of Direction",
    description: "No clear goals. Daily actions misaligned with what actually matters to you.",
    fixIcon: Compass,
    fixName: "Clarity Exercise",
    fixDesc: "Deep prompts to reconnect with your core values and realign your path.",
    fixColor: "text-orange-400",
  },
];

export default function Diagnostics() {
  const [selectedTool, setSelectedTool] = useState(null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#E0E0E0] pb-20">
      <div className="scanline fixed inset-0 pointer-events-none z-50" />

      {/* Header */}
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
              TOOLKIT
            </h1>
            <p className="text-xs lg:text-sm text-[#888] uppercase tracking-widest mt-2">
              DIAGNOSE YOUR BLOCK → APPLY THE FIX
            </p>
          </div>
        </div>

        <p className="text-base lg:text-lg text-[#aaa] max-w-3xl mx-auto leading-relaxed">
          Pick the mental block that's holding you back.
          Each card shows the problem <span className="text-red-400 font-medium">and</span> the built-in tool to fix it.
          <span className="text-[#39FF14] font-medium"> One click. Start now.</span>
        </p>
      </motion.div>

      {/* Terminal log */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 mb-12">
        <TerminalCard title="rewrite-os --toolkit">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-mono text-sm lg:text-base space-y-2 p-6"
          >
            <p><span className="text-[#39FF14]">$</span> rewrite-os --scan --load-tools</p>
            <p className="text-[#888]">Scanning for known mental blocks...</p>
            <p className="text-red-400 font-medium">[WARN] 6 blocks detected in common patterns.</p>
            <p className="text-[#888]">Loading interactive fix protocol for each...</p>
            <p className="text-[#39FF14] font-medium">
              [READY] Select a block below to diagnose and apply the fix immediately.
            </p>
          </motion.div>
        </TerminalCard>
      </div>

      {/* Tool cards */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tools.map((tool, index) => {
            const BugIcon = tool.bugIcon;
            const FixIcon = tool.fixIcon;
            return (
              <motion.button
                key={tool.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(57,255,20,0.15)" }}
                onClick={() => setSelectedTool(tool.id)}
                className="w-full text-left bg-[#121212] border border-[#333] rounded-xl hover:border-[#39FF14]/60 hover:bg-[#161616] transition-all group overflow-hidden"
              >
                {/* Bug section */}
                <div className="p-6 border-b border-[#222]">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 border border-[#333] flex items-center justify-center text-red-500 group-hover:text-red-400 group-hover:border-red-500/40 transition-colors rounded-md flex-shrink-0">
                      <BugIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-red-500 font-mono block mb-1">{tool.code}</span>
                      <h3 className="text-base lg:text-lg font-bold text-[#E0E0E0] mb-2">{tool.title}</h3>
                      <p className="text-xs lg:text-sm text-[#888] leading-relaxed">{tool.description}</p>
                    </div>
                  </div>
                </div>

                {/* Fix section */}
                <div className="p-5 bg-[#0f0f0f] group-hover:bg-[#131313] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 border border-[#333] flex items-center justify-center ${tool.fixColor} group-hover:border-[#39FF14]/40 transition-colors rounded-md flex-shrink-0`}>
                      <FixIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-[#888] mb-0.5 uppercase tracking-wider">APPLY FIX</p>
                      <p className="text-sm font-semibold text-[#E0E0E0]">{tool.fixName}</p>
                      <p className="text-[11px] text-[#666] leading-snug mt-0.5">{tool.fixDesc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#39FF14] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Footer note */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 mt-16">
        <div className="p-6 lg:p-8 bg-[#121212] border border-[#333] rounded-xl text-center">
          <p className="text-sm lg:text-base text-[#888] leading-relaxed">
            Using any tool today earns your daily streak.
            <span className="text-[#39FF14] font-medium block mt-3">
              You are not your bugs. You are the engineer of your own upgrade.
            </span>
          </p>
        </div>
      </div>

      {/* Modal */}
      <BugModal
        bugType={selectedTool}
        isOpen={!!selectedTool}
        onClose={() => setSelectedTool(null)}
      />
    </div>
  );
}
