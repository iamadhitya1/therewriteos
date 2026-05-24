import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, CheckCircle } from "lucide-react";
import { recordActivity } from "@/utils/streak";

export default function ShipItTimer() {
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            recordActivity();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((3600 - timeLeft) / 3600) * 100;

  const reset = () => {
    setTimeLeft(60 * 60);
    setIsRunning(false);
    setIsComplete(false);
  };

  return (
    <div className="text-center">
      <div className="mb-6">
        <p className="text-[11px] text-[#888] mb-2">// FOCUS PROTOCOL</p>
        <p className="text-sm text-[#E0E0E0]">
          "Done is better than perfect. Finish the task in 60 minutes, or walk away."
        </p>
      </div>

      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="#333"
            strokeWidth="4"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="#39FF14"
            strokeWidth="4"
            strokeDasharray={553}
            strokeDashoffset={553 - (553 * progress) / 100}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {isComplete ? (
            <CheckCircle className="w-12 h-12 text-[#39FF14] mb-2" />
          ) : (
            <span className="text-4xl font-bold text-[#39FF14] font-mono">
              {formatTime(timeLeft)}
            </span>
          )}
          <span className="text-[10px] text-[#888] mt-1">
            {isComplete ? "COMPLETED!" : "REMAINING"}
          </span>
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setIsRunning(!isRunning)}
          disabled={isComplete}
          className="flex items-center gap-2 px-6 py-3 bg-[#39FF14] text-[#0a0a0a] font-semibold text-sm hover:bg-[#39FF14]/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? "PAUSE" : "START"}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-3 border border-[#333] text-[#888] hover:text-[#E0E0E0] hover:border-[#E0E0E0] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          RESET
        </button>
      </div>

      <div className="mt-6 p-3 bg-[#0a0a0a] border border-[#333]">
        <p className="text-[10px] text-[#888]">
          TIP: Pick ONE single task. Do the ugly, messy first draft. Finish it. Refine it later.
        </p>
      </div>
    </div>
  );
}