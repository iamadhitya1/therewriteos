import React from "react";
import { X } from "lucide-react";

// Import Modal Contents (Keeping original component names to preserve file structure)
import ShipItTimer from "../modals/ShipItTimer";
import CoolingProtocol from "../modals/CoolingProtocol";
import ActionGenerator from "../modals/ActionGenerator";
import AccessDenied from "../modals/AccessDenied";
import WinLogger from "../modals/WinLogger";
import LegacyMode from "../modals/LegacyMode";

const bugComponents = {
  tutorial: ActionGenerator,
  burnout: CoolingProtocol,
  perfectionism: ShipItTimer,
  boundaries: AccessDenied,
  imposter: WinLogger,
  purpose: LegacyMode,
};

// Updated to match the new, user-friendly tool names from the Solution Console
const bugTitles = {
  tutorial: "ACTION PROMPT",
  burnout: "RESET ROUTINE",
  perfectionism: "THE 'SHIP IT' TIMER",
  boundaries: "BOUNDARY SCRIPTS",
  imposter: "VICTORY LOG",
  purpose: "CLARITY EXERCISE",
};

export default function BugModal({ bugType, isOpen, onClose }) {
  if (!isOpen) return null;

  const Component = bugComponents[bugType];
  const title = bugTitles[bugType];

  if (!Component) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#121212] border border-[#333] shadow-2xl shadow-[#39FF14]/10">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#333] bg-[#0d0d0d]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              {/* Keeping the sleek macOS-style window controls */}
              <div className="w-2.5 h-2.5 bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 bg-[#27ca40]" />
            </div>
            <span className="text-[10px] text-[#39FF14] uppercase tracking-wider ml-2">
              {title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-[#888] hover:text-[#E0E0E0] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <Component />
        </div>
      </div>
    </div>
  );
}