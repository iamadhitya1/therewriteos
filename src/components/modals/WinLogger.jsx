import React, { useState, useEffect } from "react";
import { Plus, Trophy, Trash2 } from "lucide-react";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

export default function WinLogger() {
  const { user } = useUser();
  const uid = user?.id;
  const winsKey = uid ? `rewrite_wins_${uid}` : 'rewrite_wins';

  const [wins, setWins] = useState(() => {
    const saved = localStorage.getItem(winsKey);
    return saved ? JSON.parse(saved) : [];
  });
  const [newWin, setNewWin] = useState("");

  useEffect(() => {
    localStorage.setItem(winsKey, JSON.stringify(wins));
  }, [wins, winsKey]);

  const addWin = () => {
    if (!newWin.trim()) return;
    const win = {
      id: Date.now(),
      text: newWin.trim(),
      date: new Date().toISOString(),
    };
    setWins([win, ...wins]);
    setNewWin("");
    recordActivity(uid);
  };

  const deleteWin = (id) => {
    setWins(wins.filter(w => w.id !== id));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <p className="text-[11px] text-[#888] mb-2">// VICTORY TRACKER</p>
        <p className="text-sm text-[#E0E0E0]">
          "Imposter syndrome can't survive documented evidence of your wins."
        </p>
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newWin}
          onChange={(e) => setNewWin(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addWin()}
          placeholder="Log a win (big or small)..."
          className="flex-1 bg-[#0a0a0a] border border-[#333] px-4 py-3 text-sm text-[#E0E0E0] placeholder-[#888] focus:outline-none focus:border-[#39FF14]"
        />
        <button
          onClick={addWin}
          disabled={!newWin.trim()}
          className="px-4 py-3 bg-[#39FF14] text-[#0a0a0a] font-semibold hover:bg-[#39FF14]/80 disabled:opacity-50 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-3 bg-[#0a0a0a] border border-[#333] text-center">
          <Trophy className="w-5 h-5 text-[#39FF14] mx-auto mb-1" />
          <p className="text-2xl font-bold text-[#39FF14]">{wins.length}</p>
          <p className="text-[10px] text-[#888]">TOTAL WINS</p>
        </div>
        <div className="p-3 bg-[#0a0a0a] border border-[#333] text-center">
          <p className="text-2xl font-bold text-[#39FF14]">
            {wins.filter(w => {
              const winDate = new Date(w.date);
              const today = new Date();
              return winDate.toDateString() === today.toDateString();
            }).length}
          </p>
          <p className="text-[10px] text-[#888]">TODAY'S WINS</p>
        </div>
      </div>

      {/* Win List */}
      <div className="space-y-2 max-h-[200px] overflow-y-auto">
        {wins.length === 0 ? (
          <div className="p-6 bg-[#0a0a0a] border border-[#333] text-center">
            <p className="text-sm text-[#888]">No wins logged yet. Start documenting!</p>
          </div>
        ) : (
          wins.map((win) => (
            <div
              key={win.id}
              className="flex items-start gap-3 p-3 bg-[#0a0a0a] border border-[#333] group hover:border-[#39FF14]/50 transition-colors"
            >
              <div className="w-6 h-6 bg-[#39FF14]/20 border border-[#39FF14] flex items-center justify-center flex-shrink-0">
                <span className="text-[#39FF14] text-xs">✓</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#E0E0E0]">{win.text}</p>
                <p className="text-[10px] text-[#888] mt-1">{formatDate(win.date)}</p>
              </div>
              <button
                onClick={() => deleteWin(win.id)}
                className="opacity-0 group-hover:opacity-100 text-[#888] hover:text-red-500 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
