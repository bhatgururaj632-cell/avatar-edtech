import React from "react";

export default function ConceptMastery({ mastery = 20, hasMessages = false, onExportSummary }) {
  const safeMastery = Math.max(0, Math.min(100, Number(mastery) || 0));

  return (
    <div className="p-4 border-t border-white/10 bg-[#071A45]/80 space-y-3">
      <div className="rounded-xl bg-[#0B2257]/90 border border-[#00C8F0]/20 p-3">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-blue-100">Concept Mastery</span>
          <span className="font-bold tabular-nums text-[#00C8F0]">{safeMastery}%</span>
        </div>
        <div
          className="w-full h-2 rounded-full bg-[#071A45] overflow-hidden p-[1px] border border-white/10"
          role="progressbar"
          aria-valuenow={safeMastery}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Concept Mastery Progress"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#18C78E] to-[#00C8F0] transition-all duration-500 ease-out"
            style={{ width: `${safeMastery}%` }}
          />
        </div>
      </div>

      {hasMessages && (
        <button
          type="button"
          onClick={onExportSummary}
          className="w-full py-2 px-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-xs font-medium text-blue-100 hover:text-white flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <svg className="w-3.5 h-3.5 text-[#00C8F0]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          <span>Export Revision Notes (.md)</span>
        </button>
      )}
    </div>
  );
}