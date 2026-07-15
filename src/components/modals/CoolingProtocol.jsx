import React, { useState, useEffect } from "react";
import { Play, Pause } from "lucide-react";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

export default function CoolingProtocol() {
  const { user } = useUser();
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState("inhale"); // inhale, hold, exhale
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const phases = [
      { name: "inhale", duration: 4000 },
      { name: "hold", duration: 4000 },
      { name: "exhale", duration: 4000 },
    ];

    let currentPhaseIndex = phases.findIndex(p => p.name === phase);

    const timeout = setTimeout(() => {
      const nextIndex = (currentPhaseIndex + 1) % phases.length;
      setPhase(phases[nextIndex].name);
      if (nextIndex === 0) {
        setCycles(prev => {
          const next = prev + 1;
          if (next === 3) recordActivity(user?.id); // Earn streak after 3 full cycles
          return next;
        });
      }
    }, phases[currentPhaseIndex].duration);

    return () => clearTimeout(timeout);
  }, [isRunning, phase, user?.id]);

  const getCircleSize = () => {
    if (!isRunning) return "scale-75";
    switch (phase) {
      case "inhale": return "scale-100";
      case "hold": return "scale-100";
      case "exhale": return "scale-50";
      default: return "scale-75";
    }
  };

  const getPhaseText = () => {
    if (!isRunning) return "READY";
    switch (phase) {
      case "inhale": return "BREATHE IN";
      case "hold": return "HOLD";
      case "exhale": return "BREATHE OUT";
      default: return "READY";
    }
  };

  const reset = () => {
    setIsRunning(false);
    setPhase("inhale");
    setCycles(0);
  };

  return (
    <div className="text-center">
      <div className="mb-6">
        <p className="text-[11px] text-[#888] mb-2">// RESET ROUTINE</p>
        <p className="text-sm text-[#E0E0E0]">
          "High stress detected. Let's physically lower your heart rate."
        </p>
      </div>

      <div className="relative w-64 h-64 mx-auto mb-6 flex items-center justify-center">
        {/* Outer ring */}
        <div className="absolute inset-0 border-2 border-[#333] opacity-30" />

        {/* Breathing shape */}
        <div
          className={`w-40 h-40 bg-[#39FF14]/20 border-2 border-[#39FF14] transition-transform duration-[4000ms] ease-in-out ${getCircleSize()}`}
          style={{ transitionTimingFunction: 'ease-in-out' }}
        >
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-[#39FF14]">
              {getPhaseText()}
            </span>
            <span className="text-[10px] text-[#888] mt-2">
              CYCLE {cycles + 1}
            </span>
          </div>
        </div>

        {/* Corner markers */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#39FF14]" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#39FF14]" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#39FF14]" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#39FF14]" />
      </div>

      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="flex items-center gap-2 px-6 py-3 bg-[#39FF14] text-[#0a0a0a] font-semibold text-sm hover:bg-[#39FF14]/80 transition-colors"
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? "PAUSE" : "START"}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-3 border border-[#333] text-[#888] hover:text-[#E0E0E0] hover:border-[#E0E0E0] transition-colors"
        >
          RESET
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center mb-4">
        <div className="p-2 bg-[#0a0a0a] border border-[#333]">
          <p className="text-[10px] text-[#888]">INHALE</p>
          <p className="text-sm text-[#39FF14]">4s</p>
        </div>
        <div className="p-2 bg-[#0a0a0a] border border-[#333]">
          <p className="text-[10px] text-[#888]">HOLD</p>
          <p className="text-sm text-[#39FF14]">4s</p>
        </div>
        <div className="p-2 bg-[#0a0a0a] border border-[#333]">
          <p className="text-[10px] text-[#888]">EXHALE</p>
          <p className="text-sm text-[#39FF14]">4s</p>
        </div>
      </div>

      <p className="text-[10px] text-[#888]">
        Complete 5+ cycles to naturally lower anxiety and restore focus.
      </p>
    </div>
  );
}
