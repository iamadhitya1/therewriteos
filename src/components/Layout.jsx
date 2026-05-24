import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Wrench,
  Code2,
  Info,
  Terminal,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "DASHBOARD" },
    { path: "/toolkit", icon: Wrench, label: "TOOLKIT" },
    { path: "/journal", icon: Code2, label: "JOURNAL" },
    { path: "/about", icon: Info, label: "ABOUT" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#E0E0E0] font-mono relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'JetBrains Mono', 'Courier New', monospace;
        }
        
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #333;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #39FF14;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .cursor-blink {
          animation: blink 1s infinite;
        }

        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }

        .scanline {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(to bottom, transparent, rgba(57, 255, 20, 0.1), transparent);
          animation: scan 10s linear infinite;
          pointer-events: none;
          z-index: 100;
        }
      `}</style>

      <div className="scanline" />

      {/* Desktop Side Rail */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-20 bg-[#121212] border-r border-[#333] flex-col items-center py-6 z-50">
        <div className="mb-8">
          <Terminal className="w-8 h-8 text-[#39FF14]" />
        </div>
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center w-16 h-16 transition-all duration-300 ${
                isActive(item.path)
                  ? "bg-[#39FF14]/10 text-[#39FF14] border-l-4 border-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.3)]" 
                  : "text-[#888] hover:text-[#E0E0E0] hover:bg-[#1a1a1a] hover:shadow-[0_0_10px_rgba(57,255,20,0.15)]"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[8px] mt-1 uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="text-[8px] text-[#333] rotate-180 writing-vertical-rl">
          v1.0.0_REWRITE_OS
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-20 pb-24 lg:pb-0 min-h-screen">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#121212] border-t border-[#333] z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 ${
                isActive(item.path)
                  ? "text-[#39FF14] border-t-4 border-[#39FF14] bg-[#39FF14]/5 shadow-[0_-4px_15px_rgba(57,255,20,0.2)]" 
                  : "text-[#888] hover:text-[#E0E0E0]"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[8px] mt-1 uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Slide-in Menu (full screen overlay) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="lg:hidden fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-[#333]">
              <div className="text-2xl font-black bg-gradient-to-r from-[#39FF14] to-[#00ff9d] bg-clip-text text-transparent">
                Rewrite OS
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={32} className="text-[#39FF14]" />
              </button>
            </div>

            <nav className="flex flex-col gap-8 p-8 text-center text-xl">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`transition-all duration-300 ${
                    isActive(item.path)
                      ? "text-[#39FF14] font-bold scale-105" 
                      : "text-[#aaa] hover:text-[#39FF14] hover:scale-105"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto p-6 text-center text-sm text-[#888] border-t border-[#333]">
              © 2026 Rewrite Labs • Debug Your Life
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}