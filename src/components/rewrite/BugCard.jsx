import React from "react";

export default function BugCard({ icon: Icon, title, description, code, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-[#121212] border border-[#333] p-4 hover:border-[#39FF14] hover:bg-[#39FF14]/5 transition-all group"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 border border-[#333] flex items-center justify-center text-red-500 group-hover:text-[#39FF14] group-hover:border-[#39FF14] transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] text-red-500 font-mono">{code}</span>
          </div>
          <h3 className="text-sm font-semibold text-[#E0E0E0] mb-1">{title}</h3>
          <p className="text-[11px] text-[#888] leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-[#333] flex items-center justify-between">
        {/* Changed from ACTIVE to IDENTIFIED for a clearer self-growth vibe */}
        <span className="text-[10px] text-[#888]">STATUS: IDENTIFIED</span>
        <span className="text-[10px] text-[#39FF14] opacity-0 group-hover:opacity-100 transition-opacity">
          [VIEW SOLUTION] →
        </span>
      </div>
    </button>
  );
}