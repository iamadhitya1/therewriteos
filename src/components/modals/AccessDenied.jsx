import React, { useState } from "react";
import { Copy, Check, Briefcase, Users, Home } from "lucide-react";
import { recordActivity } from "@/utils/streak";
import { useUser } from "@clerk/clerk-react";

const scripts = {
  work: [
    "Thanks for thinking of me. I'm at capacity with current projects right now. Let's revisit this next quarter.",
    "I appreciate the opportunity, but I need to decline to protect my current commitments.",
    "I'm focusing on [X project] right now. Can we schedule this for after [date]?",
    "That's outside my current scope. Have you considered asking [colleague name]?",
    "I'd love to help, but my bandwidth is fully allocated. Can we find an alternative solution?",
  ],
  social: [
    "Thanks for the invite! I'm taking some time for myself this weekend. Let's catch up soon though!",
    "I appreciate you thinking of me, but I'm going to pass this time. Have fun!",
    "Not feeling up for it today, but thanks for understanding. Next time!",
    "I'm on a social recharge break right now. Rain check?",
    "Sounds great, but I need to prioritize rest tonight. Let's plan something for next week!",
  ],
  family: [
    "I love you, but I need some alone time to recharge. Can we talk tomorrow?",
    "I understand this is important to you. I need to focus on [X] right now, but let's discuss it this weekend.",
    "I'm not in the right headspace for this conversation. Can we schedule a better time?",
    "I appreciate your concern, but I've made my decision. I hope you can support me.",
    "I hear you. Let me think about it and get back to you with a clearer answer.",
  ],
};

export default function AccessDenied() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState("work");
  const [copiedIndex, setCopiedIndex] = useState(null);

  const tabs = [
    { id: "work", label: "WORK", icon: Briefcase },
    { id: "social", label: "SOCIAL", icon: Users },
    { id: "family", label: "FAMILY", icon: Home },
  ];

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    recordActivity(user?.id);
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <p className="text-[11px] text-[#888] mb-2">// BOUNDARY SCRIPTS</p>
        <p className="text-sm text-[#E0E0E0]">
          "Setting boundaries isn't rude. It's self-preservation."
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#333] mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs transition-colors ${
              activeTab === tab.id
                ? "text-[#39FF14] border-b-2 border-[#39FF14] bg-[#39FF14]/5"
                : "text-[#888] hover:text-[#E0E0E0]"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scripts */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto">
        {scripts[activeTab].map((script, index) => (
          <div
            key={index}
            className="p-3 bg-[#0a0a0a] border border-[#333] hover:border-[#39FF14]/50 transition-colors group"
          >
            <p className="text-sm text-[#E0E0E0] mb-3 leading-relaxed">
              "{script}"
            </p>
            <button
              onClick={() => copyToClipboard(script, index)}
              className="flex items-center gap-2 text-[10px] text-[#888] hover:text-[#39FF14] transition-colors"
            >
              {copiedIndex === index ? (
                <>
                  <Check className="w-3 h-3 text-[#39FF14]" />
                  <span className="text-[#39FF14]">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>COPY TO CLIPBOARD</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-[#0a0a0a] border border-[#333]">
        <p className="text-[10px] text-[#888] text-center">
          TIP: Practice saying these out loud before you need them.
        </p>
      </div>
    </div>
  );
}
