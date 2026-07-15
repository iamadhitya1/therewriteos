import React, { useState } from "react";
import { Shuffle, Rocket, Check } from "lucide-react";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

const microActions = [
  "Write down 3 things you are grateful for right now.",
  "Drink a full glass of water.",
  "Do 10 pushups or stretch for 2 minutes.",
  "Send a quick text to a friend you haven't spoken to in a while.",
  "Clear off your physical desk or workspace.",
  "Read exactly one page of a book.",
  "Unsubscribe from 3 promotional emails.",
  "Close all the unused tabs in your browser.",
  "Take 5 deep breaths, focusing only on the exhale.",
  "Write down your single biggest priority for tomorrow.",
  "Walk outside for 5 minutes without your phone.",
  "Write down a terrible, 'ugly' first draft of an email or idea.",
  "Delete 5 apps you haven't used in the last month.",
  "Stand up and fix your posture for 60 seconds.",
  "Put your phone in another room for the next hour.",
];

export default function ActionGenerator() {
  const { user } = useUser();
  const uid = user?.id;
  const actionsKey = uid ? `rewrite_completed_actions_${uid}` : 'rewrite_completed_actions';

  const [currentAction, setCurrentAction] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [completedActions, setCompletedActions] = useState(() => {
    const saved = localStorage.getItem(actionsKey);
    return saved ? JSON.parse(saved) : [];
  });

  const generateAction = () => {
    setIsSpinning(true);
    let spins = 0;
    const maxSpins = 10;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * microActions.length);
      setCurrentAction(microActions[randomIndex]);
      spins++;
      if (spins >= maxSpins) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  const markComplete = () => {
    if (currentAction && !completedActions.includes(currentAction)) {
      const updated = [...completedActions, currentAction];
      setCompletedActions(updated);
      localStorage.setItem(actionsKey, JSON.stringify(updated));
      recordActivity(uid);
    }
  };

  return (
    <div className="text-center">
      <div className="mb-6">
        <p className="text-[11px] text-[#888] mb-2">// MOMENTUM PROTOCOL</p>
        <p className="text-sm text-[#E0E0E0]">
          "Stop overthinking. Start doing. Here's your micro-action."
        </p>
      </div>

      <div className="min-h-[140px] p-6 bg-[#0a0a0a] border border-[#333] mb-6 flex items-center justify-center">
        {currentAction ? (
          <div>
            <p className={`text-lg text-[#39FF14] font-semibold ${isSpinning ? 'opacity-50' : ''}`}>
              {currentAction}
            </p>
            {completedActions.includes(currentAction) && (
              <p className="text-[10px] text-[#39FF14] mt-2 flex items-center justify-center gap-1">
                <Check className="w-3 h-3" /> COMPLETED
              </p>
            )}
          </div>
        ) : (
          <p className="text-[#888] text-sm">
            Click GENERATE to get your micro-action...
          </p>
        )}
      </div>

      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={generateAction}
          disabled={isSpinning}
          className="flex items-center gap-2 px-6 py-3 bg-[#39FF14] text-[#0a0a0a] font-semibold text-sm hover:bg-[#39FF14]/80 disabled:opacity-50 transition-colors"
        >
          <Shuffle className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
          GENERATE
        </button>
        {currentAction && !completedActions.includes(currentAction) && (
          <button
            onClick={markComplete}
            className="flex items-center gap-2 px-4 py-3 border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14]/10 transition-colors"
          >
            <Rocket className="w-4 h-4" />
            COMPLETED IT!
          </button>
        )}
      </div>

      <div className="p-3 bg-[#0a0a0a] border border-[#333]">
        <div className="flex items-center justify-between text-[10px] text-[#888]">
          <span>ACTIONS COMPLETED:</span>
          <span className="text-[#39FF14]">{completedActions.length}</span>
        </div>
        <div className="w-full bg-[#333] h-1 mt-2">
          <div
            className="bg-[#39FF14] h-1 transition-all"
            style={{ width: `${Math.min((completedActions.length / 10) * 100, 100)}%` }}
          />
        </div>
        <p className="text-[10px] text-[#888] mt-1">
          Complete 10 actions to break the overthinking loop.
        </p>
      </div>
    </div>
  );
}
