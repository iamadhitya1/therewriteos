import React, { useState, useEffect } from "react";
import { Save, RefreshCw } from "lucide-react";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

const prompts = [
  "What would you work on if money wasn't a factor?",
  "What problem in the world makes you angry enough to fix it?",
  "When do you lose track of time because you're so engaged?",
  "What would 10-year-old you be proud of you for doing?",
  "If you could master one skill in the next year, what would it be?",
  "What's something you believe that most people disagree with?",
  "Who do you want to help, and how do you want to help them?",
  "What would you regret NOT doing in the next 5 years?"
];

export default function LegacyMode() {
  const { user } = useUser();
  const uid = user?.id;
  const answersKey = uid ? `rewrite_purpose_answers_${uid}` : 'rewrite_purpose_answers';

  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem(answersKey);
    return saved ? JSON.parse(saved) : {};
  });
  const [currentAnswer, setCurrentAnswer] = useState("");

  useEffect(() => {
    setCurrentAnswer(answers[currentPrompt] || "");
  }, [currentPrompt, answers]);

  const saveAnswer = () => {
    if (!currentAnswer.trim()) return;
    const updated = { ...answers, [currentPrompt]: currentAnswer };
    setAnswers(updated);
    localStorage.setItem(answersKey, JSON.stringify(updated));
    recordActivity(uid);
  };

  const nextPrompt = () => {
    saveAnswer();
    setCurrentPrompt((prev) => (prev + 1) % prompts.length);
  };

  const progress = Object.keys(answers).filter(k => answers[k]?.trim()).length;

  return (
    <div>
      <div className="mb-6 text-center">
        <p className="text-[11px] text-[#888] mb-2">// CLARITY EXERCISE</p>
        <p className="text-sm text-[#E0E0E0]">
          "Feeling lost? Let's rebuild your sense of direction."
        </p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-[10px] text-[#888] mb-2">
          <span>PROMPT {currentPrompt + 1} OF {prompts.length}</span>
          <span>{progress}/{prompts.length} ANSWERED</span>
        </div>
        <div className="w-full bg-[#333] h-1">
          <div
            className="bg-[#39FF14] h-1 transition-all"
            style={{ width: `${(progress / prompts.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Prompt */}
      <div className="p-4 bg-[#0a0a0a] border border-[#39FF14] mb-4">
        <p className="text-sm text-[#39FF14] font-semibold leading-relaxed">
          {prompts[currentPrompt]}
        </p>
      </div>

      {/* Answer Input */}
      <textarea
        value={currentAnswer}
        onChange={(e) => setCurrentAnswer(e.target.value)}
        placeholder="// Your honest answer here..."
        className="w-full h-32 bg-[#0a0a0a] border border-[#333] p-4 text-sm text-[#E0E0E0] placeholder-[#888] resize-none focus:outline-none focus:border-[#39FF14] font-mono"
      />

      {/* Actions */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={saveAnswer}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#39FF14] text-[#0a0a0a] font-semibold text-sm hover:bg-[#39FF14]/80 transition-colors"
        >
          <Save className="w-4 h-4" />
          SAVE
        </button>
        <button
          onClick={nextPrompt}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-[#333] text-[#888] hover:text-[#E0E0E0] hover:border-[#E0E0E0] transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          NEXT PROMPT
        </button>
      </div>

      {/* Saved Answers Preview */}
      {progress > 0 && (
        <div className="mt-6 p-3 bg-[#0a0a0a] border border-[#333]">
          <p className="text-[10px] text-[#888] mb-2">YOUR CORE VALUES ARE TAKING SHAPE...</p>
          <div className="flex flex-wrap gap-1">
            {prompts.map((_, index) => (
              <div
                key={index}
                className={`w-6 h-6 flex items-center justify-center text-[10px] border ${
                  answers[index]?.trim()
                    ? "bg-[#39FF14]/20 border-[#39FF14] text-[#39FF14]"
                    : "border-[#333] text-[#888]"
                }`}
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
