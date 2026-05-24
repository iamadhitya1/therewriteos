import React from "react";

export default function TechMarquee() {
  // Replaced technical stack terms with growth and mindset concepts
  const concepts = [
    "AWARENESS", "CONSISTENCY", "RESILIENCE", "ITERATION", "FOCUS", "CLARITY",
    "DISCIPLINE", "GROWTH", "HABITS", "INTENTION", "REFRAME", "MOMENTUM",
    "PROGRESS", "BALANCE", "PURPOSE", "MINDFULNESS"
  ];

  const doubled = [...concepts, ...concepts];

  return (
    <div className="overflow-hidden bg-[#121212] border-y border-[#333] py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((concept, index) => (
          <span 
            key={index} 
            className="mx-8 text-xs text-[#39FF14]/60 font-mono tracking-widest"
          >
            [{concept}]
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}