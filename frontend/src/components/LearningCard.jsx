import React from "react";

const ACCENT_STYLES = {
  purple: {
    iconBg: "bg-[#8B5CF6]/12 text-[#8B5CF6] border-[#8B5CF6]/25",
    hoverBorder: "hover:border-[#8B5CF6]/45",
    badgeText: "text-[#8B5CF6]",
  },
  green: {
    iconBg: "bg-[#18C78E]/12 text-[#18C78E] border-[#18C78E]/25",
    hoverBorder: "hover:border-[#18C78E]/45",
    badgeText: "text-[#18C78E]",
  },
  orange: {
    iconBg: "bg-[#F59E0B]/12 text-[#F59E0B] border-[#F59E0B]/25",
    hoverBorder: "hover:border-[#F59E0B]/45",
    badgeText: "text-[#F59E0B]",
  },
  pink: {
    iconBg: "bg-[#EC4899]/12 text-[#EC4899] border-[#EC4899]/25",
    hoverBorder: "hover:border-[#EC4899]/45",
    badgeText: "text-[#EC4899]",
  },
};

export default function LearningCard({ card, onSelect }) {
  const style = ACCENT_STYLES[card.accent] || ACCENT_STYLES.purple;

  return (
    <button
      type="button"
      onClick={() => onSelect(card)}
      className={`group w-full text-left p-4 sm:p-5 rounded-2xl bg-white/95 hover:bg-white border border-slate-200/80 ${style.hoverBorder} shadow-sm hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF] transition-all duration-200 flex items-center justify-between gap-3.5 cursor-pointer`}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <div
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBg}`}
        >
          {card.icon}
        </div>
        <div className="min-w-0">
          <div className="font-display text-[15px] font-bold text-[#101B3D] group-hover:text-[#1769FF] transition-colors truncate">
            {card.title}
          </div>
          <p className="text-xs sm:text-[13px] text-[#65738B] mt-1 leading-snug">
            {card.description}
          </p>
        </div>
      </div>

      <span className="w-8 h-8 rounded-full bg-[#F4F8FF] group-hover:bg-[#1769FF] text-[#65738B] group-hover:text-white flex items-center justify-center shrink-0 transition-all">
        <svg
          className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </button>
  );
}