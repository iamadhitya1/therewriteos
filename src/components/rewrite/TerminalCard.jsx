import React from "react";

export default function TerminalCard({ 
  children, 
  title, 
  className = "",
  headerContent
}) {
  return (
    <div className={`bg-[#121212] border border-[#333] ${className}`}>
      {title && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#333] bg-[#0d0d0d]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 bg-[#27ca40]" />
            </div>
            <span className="text-[10px] text-[#888] uppercase tracking-wider ml-2">
              {title}
            </span>
          </div>
          {headerContent}
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
}