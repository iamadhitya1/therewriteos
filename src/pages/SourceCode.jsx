import React, { useState, useEffect } from "react";
import { Code2, GitCommit, Trash2, Clock, Trophy, Plus, Zap } from "lucide-react";
import TerminalCard from "@/components/rewrite/TerminalCard";
import { motion, AnimatePresence } from "framer-motion";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

export default function SourceCode() {
  const { user } = useUser();
  const uid = user?.id;

  const [activeTab, setActiveTab] = useState("struggles");

  // ── Struggles (journal) ──────────────────────────────────────────────────
  const [entry, setEntry] = useState("");
  const journalKey = uid ? `rewrite_journal_${uid}` : 'rewrite_journal';
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem(journalKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(journalKey, JSON.stringify(entries));
  }, [entries, journalKey]);

  const saveEntry = () => {
    if (!entry.trim()) return;
    const newEntry = {
      id: Date.now(),
      content: entry.trim(),
      timestamp: new Date().toISOString(),
      hash: Math.random().toString(36).substring(2, 9),
    };
    setEntries([newEntry, ...entries]);
    setEntry("");
    recordActivity(uid); // Earning streak by journaling
  };

  const deleteEntry = (id) => setEntries(entries.filter(e => e.id !== id));

  const weeklyCount = entries.filter(e => {
    const entryDate = new Date(e.timestamp);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return entryDate > weekAgo;
  }).length;

  // ── Wins ─────────────────────────────────────────────────────────────────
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
    recordActivity(uid); // Earning streak by logging a win
  };

  const deleteWin = (id) => setWins(wins.filter(w => w.id !== id));

  const todayWins = wins.filter(w => {
    const winDate = new Date(w.date);
    return winDate.toDateString() === new Date().toDateString();
  }).length;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const tabs = [
    { id: "struggles", label: "STRUGGLES", icon: Code2, count: entries.length },
    { id: "wins", label: "WINS", icon: Trophy, count: wins.length },
  ];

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
            <Code2 className="w-7 h-7 lg:w-8 lg:h-8 text-[#39FF14]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-5xl font-black text-[#E0E0E0] tracking-tight">
              MIND LOG
            </h1>
            <p className="text-xs lg:text-sm text-[#888] uppercase tracking-widest mt-2">
              THOUGHT PATTERN LOG v1.0
            </p>
          </div>
        </div>
        <p className="text-base lg:text-lg text-[#aaa] max-w-3xl mx-auto leading-relaxed">
          Write the struggle to release it. Log the win to own it.
          <span className="text-[#39FF14] font-medium"> Both earn your streak.</span>
        </p>
      </motion.div>

      {/* Tab switcher */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-8">
        <div className="flex border border-[#333] rounded-xl overflow-hidden max-w-sm mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? "bg-[#39FF14] text-black"
                    : "bg-[#121212] text-[#888] hover:text-[#E0E0E0] hover:bg-[#1a1a1a]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab.id ? "bg-black/20 text-black" : "bg-[#333] text-[#888]"
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-8">
        <AnimatePresence mode="wait">

          {/* ── STRUGGLES TAB ─────────────────────────────────────────── */}
          {activeTab === "struggles" && (
            <motion.div
              key="struggles"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-12"
            >
              {/* Editor */}
              <TerminalCard
                title="capture_thought.log"
                headerContent={<span className="text-sm text-[#888]">{entry.length} chars</span>}
              >
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm text-[#888]">1</span>
                    <span className="text-sm text-purple-400">// CAPTURE THE THOUGHT</span>
                  </div>
                  <textarea
                    value={entry}
                    onChange={(e) => setEntry(e.target.value)}
                    placeholder={`// Write the negative thought exactly as it appears...\n\n// Examples:\n// 'I'm not good enough to apply for that job.'\n// 'Everyone else has it figured out.'\n// 'I'll never be successful like them.'`}
                    className="w-full h-64 lg:h-80 bg-[#0a0a0a] border border-[#333] p-6 text-base lg:text-lg text-[#E0E0E0] placeholder-[#555] resize-none focus:outline-none focus:border-[#39FF14] focus:ring-2 focus:ring-[#39FF14]/30 rounded-md font-mono leading-relaxed transition-all"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={saveEntry}
                    disabled={!entry.trim()}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-[#39FF14] text-black font-bold text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:shadow-[0_0_50px_rgba(57,255,20,0.6)] transition-all"
                  >
                    <GitCommit className="w-6 h-6" />
                    SAVE ENTRY
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setEntry("")}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-5 border-2 border-[#333] text-[#888] hover:text-[#E0E0E0] hover:border-[#39FF14]/50 font-medium text-lg rounded-xl transition-all"
                  >
                    CLEAR
                  </motion.button>
                </div>

                <div className="mt-6 p-4 bg-[#0a0a0a] border border-[#333] rounded">
                  <p className="text-sm text-[#888] text-center">
                    TIP: Externalizing the thought is the first patch — it loses power once written.
                  </p>
                </div>
              </TerminalCard>

              {/* History */}
              <TerminalCard title="past_entries.log">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-[#39FF14]" />
                    <span className="text-lg font-semibold text-[#E0E0E0]">Past Entries</span>
                  </div>
                  <span className="text-sm text-[#888]">
                    {entries.length} total · {weeklyCount} this week
                  </span>
                </div>

                <div className="space-y-5 max-h-[500px] lg:max-h-[700px] overflow-y-auto pr-2">
                  {entries.length === 0 ? (
                    <div className="p-10 bg-[#0a0a0a] border border-[#333] rounded-xl text-center">
                      <p className="text-lg text-[#888]">No entries yet.</p>
                      <p className="text-sm text-[#555] mt-2">
                        Start logging your thoughts to build your rewrite history.
                      </p>
                    </div>
                  ) : (
                    entries.map((log, index) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        whileHover={{ scale: 1.02 }}
                        className="p-6 bg-[#0f0f0f] border border-[#222] rounded-xl hover:border-[#39FF14]/50 transition-all group relative"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <GitCommit className="w-5 h-5 text-[#39FF14]" />
                            <span className="text-xs text-[#39FF14] font-mono">ID:{log.hash}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-[#888]">{formatDate(log.timestamp)}</span>
                            <button
                              onClick={() => deleteEntry(log.id)}
                              className="opacity-0 group-hover:opacity-100 text-[#888] hover:text-red-500 transition-all"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-base text-[#E0E0E0] leading-relaxed whitespace-pre-wrap">
                          {log.content}
                        </p>
                      </motion.div>
                    ))
                  )}
                </div>

                {entries.length > 0 && (
                  <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="p-8 bg-[#121212] border border-[#333] rounded-xl text-center hover:border-[#39FF14]/50 transition-all">
                      <p className="text-sm text-[#888] mb-2 uppercase tracking-wider">TOTAL ENTRIES</p>
                      <p className="text-5xl lg:text-6xl font-black text-[#39FF14]">{entries.length}</p>
                    </div>
                    <div className="p-8 bg-[#121212] border border-[#333] rounded-xl text-center hover:border-[#39FF14]/50 transition-all">
                      <p className="text-sm text-[#888] mb-2 uppercase tracking-wider">THIS WEEK</p>
                      <p className="text-5xl lg:text-6xl font-black text-[#39FF14]">{weeklyCount}</p>
                    </div>
                  </div>
                )}
              </TerminalCard>
            </motion.div>
          )}

          {/* ── WINS TAB ─────────────────────────────────────────────── */}
          {activeTab === "wins" && (
            <motion.div
              key="wins"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-12"
            >
              {/* Add a win */}
              <TerminalCard title="log_win.exe">
                <div className="mb-8 text-center">
                  <p className="text-[11px] text-[#888] mb-3 uppercase tracking-wider">// VICTORY TRACKER</p>
                  <p className="text-lg lg:text-xl text-[#E0E0E0] leading-relaxed">
                    "Imposter syndrome can't survive documented evidence of your wins."
                  </p>
                </div>

                <div className="flex gap-3 mb-8">
                  <input
                    type="text"
                    value={newWin}
                    onChange={(e) => setNewWin(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addWin()}
                    placeholder="Log a win — big or small..."
                    className="flex-1 bg-[#0a0a0a] border border-[#333] px-6 py-4 text-base text-[#E0E0E0] placeholder-[#555] focus:outline-none focus:border-[#39FF14] focus:ring-2 focus:ring-[#39FF14]/30 rounded-lg transition-all font-mono"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addWin}
                    disabled={!newWin.trim()}
                    className="px-6 py-4 bg-[#39FF14] text-black font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:shadow-[0_0_40px_rgba(57,255,20,0.6)] transition-all"
                  >
                    <Plus className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Win stats */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="p-8 bg-[#0f0f0f] border border-[#222] rounded-xl text-center hover:border-[#39FF14]/50 transition-all">
                    <Trophy className="w-8 h-8 text-[#39FF14] mx-auto mb-3" />
                    <p className="text-4xl lg:text-5xl font-black text-[#39FF14] mb-2">{wins.length}</p>
                    <p className="text-sm text-[#888] uppercase tracking-wider">TOTAL WINS</p>
                  </div>
                  <div className="p-8 bg-[#0f0f0f] border border-[#222] rounded-xl text-center hover:border-[#39FF14]/50 transition-all">
                    <Zap className="w-8 h-8 text-[#39FF14] mx-auto mb-3" />
                    <p className="text-4xl lg:text-5xl font-black text-[#39FF14] mb-2">{todayWins}</p>
                    <p className="text-sm text-[#888] uppercase tracking-wider">TODAY'S WINS</p>
                  </div>
                </div>

                <div className="p-4 bg-[#0a0a0a] border border-[#333] rounded">
                  <p className="text-sm text-[#888] text-center">
                    TIP: Even "replied to that email" counts. Volume of wins matters.
                  </p>
                </div>
              </TerminalCard>

              {/* Win history */}
              <TerminalCard title="win_history.log">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-[#39FF14]" />
                    <span className="text-lg font-semibold text-[#E0E0E0]">Your Wins</span>
                  </div>
                  <span className="text-sm text-[#888]">{wins.length} total</span>
                </div>

                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {wins.length === 0 ? (
                    <div className="p-10 bg-[#0a0a0a] border border-[#333] rounded-xl text-center">
                      <p className="text-lg text-[#888]">No wins logged yet.</p>
                      <p className="text-sm text-[#555] mt-2">
                        Start small. Anything counts.
                      </p>
                    </div>
                  ) : (
                    wins.map((win, index) => (
                      <motion.div
                        key={win.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04, duration: 0.4 }}
                        whileHover={{ scale: 1.02 }}
                        className="flex items-start gap-4 p-5 bg-[#0f0f0f] border border-[#222] rounded-xl hover:border-[#39FF14]/50 transition-all group"
                      >
                        <div className="w-8 h-8 bg-[#39FF14]/20 border border-[#39FF14] rounded-md flex items-center justify-center flex-shrink-0">
                          <span className="text-[#39FF14] text-sm font-bold">✓</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-base text-[#E0E0E0] leading-relaxed">{win.text}</p>
                          <p className="text-xs text-[#888] mt-1">{formatDate(win.date)}</p>
                        </div>
                        <button
                          onClick={() => deleteWin(win.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#888] hover:text-red-500 transition-all flex-shrink-0"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              </TerminalCard>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
