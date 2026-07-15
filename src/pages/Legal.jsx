import React from "react";
import { Link } from "react-router-dom";
import { Scale } from "lucide-react";

function P({ children }) {
  return <p className="text-sm text-[#aaa] leading-relaxed mb-3">{children}</p>;
}

function H3({ children }) {
  return <h3 className="text-xs font-bold text-[#E0E0E0] uppercase tracking-wider mt-5 mb-2">{children}</h3>;
}

export default function Legal() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#E0E0E0] pb-20">
      <div className="scanline fixed inset-0 pointer-events-none z-50" />

      <div className="text-center py-16 px-6 lg:px-12 border-b border-[#222]">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-14 h-14 bg-[#39FF14]/10 border-2 border-[#39FF14] rounded-full flex items-center justify-center">
            <Scale className="w-7 h-7 text-[#39FF14]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-5xl font-black tracking-tight">LEGAL</h1>
            <p className="text-xs text-[#888] uppercase tracking-widest mt-2">REWRITE OS · REWRITE LABS</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-10">
        <section className="mb-10 pb-8 border-b border-[#222]">
          <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-4">Privacy Policy</h2>
          <P>Rewrite OS is a free product of Rewrite Labs. This policy explains what data we collect and how it's used.</P>

          <H3>What we collect</H3>
          <P>Account data — your name and email via Clerk (our authentication provider). Your dashboard data (goals, habits, journal entries, streaks) is stored in your browser's local storage and is not sent to our servers.</P>

          <H3>Third-party services</H3>
          <P>Clerk (authentication) — governed by <a href="https://clerk.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-[#39FF14]">Clerk's Privacy Policy</a>.</P>

          <H3>Data retention &amp; deletion</H3>
          <P>Your dashboard data lives only in your browser and is removed if you clear your browser storage. To delete your account, email <strong className="text-[#E0E0E0]">rewritelabshq@gmail.com</strong> — processed within 7 business days.</P>
        </section>

        <section className="mb-10 pb-8 border-b border-[#222]">
          <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-4">Terms &amp; Conditions</h2>
          <P>By using Rewrite OS, you agree to these terms. If you do not agree, please do not use the service.</P>

          <H3>Eligibility</H3>
          <P>You must be at least 18 years old to use Rewrite OS.</P>

          <H3>Disclaimer</H3>
          <P>Rewrite OS is a personal productivity tool, not professional coaching, medical, or psychological advice. Rewrite OS is 100% free — there is no paid tier, and no refund policy applies.</P>

          <H3>Acceptable use</H3>
          <P>You must not attempt to abuse, reverse-engineer, or overload the service.</P>

          <H3>Limitation of liability</H3>
          <P>Rewrite OS is provided "as is" without warranties. Rewrite Labs is not liable for any indirect, incidental, or consequential damages arising from your use of the service.</P>

          <H3>Changes to terms</H3>
          <P>We may update these terms at any time. Continued use after changes constitutes acceptance.</P>
        </section>

        <section>
          <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-4">Contact Us</h2>
          <P>For questions or data requests:</P>
          <div className="bg-[#121212] border border-[#333] rounded-lg p-4 mt-2">
            <p className="text-sm text-[#aaa] mb-1"><span className="text-[#39FF14]">Email:</span> <a href="mailto:rewritelabshq@gmail.com?subject=Rewrite%20OS%20Support" className="text-[#E0E0E0]">rewritelabshq@gmail.com</a></p>
            <p className="text-sm text-[#aaa] mb-1"><span className="text-[#39FF14]">Product:</span> Rewrite OS by Rewrite Labs</p>
            <p className="text-sm text-[#aaa]"><span className="text-[#39FF14]">Response time:</span> within 2 business days</p>
          </div>
        </section>

        <Link to="/about" className="inline-block mt-10 text-xs text-[#888] uppercase tracking-widest hover:text-[#39FF14] transition-colors">
          ← Back to About
        </Link>
      </div>
    </div>
  );
}
