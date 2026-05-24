import React from "react";
import { CheckCircle, XCircle, ArrowRight } from "lucide-react";

export default function SuccessLog({ name, role, errorType, patchType, avatar }) {
  return (
    <div className="bg-[#121212] border border-[#333] p-4 hover:border-[#39FF14]/50 transition-colors">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#39FF14] text-sm font-bold">
          {avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-[#E0E0E0]">{name}</span>
            <span className="text-[10px] text-[#888] px-1.5 py-0.5 bg-[#1a1a1a] border border-[#333]">
              {role}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="flex items-center gap-1 text-red-500">
              <XCircle className="w-3 h-3" />
              [CHALLENGE] {errorType}
            </span>
            <ArrowRight className="w-3 h-3 text-[#888]" />
            <span className="flex items-center gap-1 text-[#39FF14]">
              <CheckCircle className="w-3 h-3" />
              [RESOLVED]
            </span>
          </div>
          <p className="text-[10px] text-[#888] mt-2 leading-relaxed">
            {patchType}
          </p>
        </div>
      </div>
    </div>
  );
}