import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton } from '@clerk/clerk-react';
import { Zap, Terminal } from 'lucide-react';
import Layout from '@/components/Layout';

import Dashboard from '@/pages/Dashboard';
import Diagnostics from '@/pages/Diagnostics';
import SourceCode from '@/pages/SourceCode';
import SystemInfo from '@/pages/SystemInfo';
import Legal from '@/pages/Legal';

function SignInScreen() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center font-mono px-4">
      <div className="scanline fixed inset-0 pointer-events-none z-50" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        * { font-family: 'JetBrains Mono', 'Courier New', monospace; }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        .scanline {
          position: fixed; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(to bottom, transparent, rgba(57,255,20,0.1), transparent);
          animation: scan 10s linear infinite;
          pointer-events: none; z-index: 100;
        }
      `}</style>

      <div className="text-center max-w-sm w-full">
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-16 border-2 border-[#39FF14] flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)]">
            <Terminal className="w-8 h-8 text-[#39FF14]" />
          </div>
        </div>

        <p className="text-[10px] text-[#39FF14] mb-3 tracking-[0.4em] uppercase">
          REWRITE_OS v1.0.0
        </p>
        <h1 className="text-3xl font-black text-[#E0E0E0] mb-2 uppercase tracking-tight">
          Debug Your Life
        </h1>
        <p className="text-[#888] text-sm mb-10 leading-relaxed">
          Identify mental bugs. Apply daily tools.<br />Build consistency. Become your best self.
        </p>

        <SignInButton mode="modal">
          <button className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#39FF14] hover:bg-[#2ecc0f] text-black font-bold text-sm uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(57,255,20,0.5)] hover:shadow-[0_0_50px_rgba(57,255,20,0.7)]">
            <Zap className="w-5 h-5" />
            Sign In to Start Your Rewrite
          </button>
        </SignInButton>

        <p className="text-[#555] text-[10px] uppercase tracking-wider mt-6">
          Free · Your data · Your progress
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <SignedIn>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/toolkit" element={<Diagnostics />} />

            {/* Legacy redirects */}
            <Route path="/diagnostics" element={<Navigate to="/toolkit" replace />} />
            <Route path="/solutions" element={<Navigate to="/toolkit" replace />} />

            <Route path="/journal" element={<SourceCode />} />
            <Route path="/about" element={<SystemInfo />} />
            <Route path="/legal" element={<Legal />} />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </SignedIn>

      <SignedOut>
        <SignInScreen />
      </SignedOut>
    </BrowserRouter>
  );
}

export default App;
