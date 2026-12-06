import React from "react";

export default function GuidedExplainBanner({
  mode,
  selectedModeObj,
  rubric,
  onToggleRubricItem,
  quizScore,
  dismissed,
  onDismiss,
  onRestore,
}) {
  if (dismissed) {
    return (
      <div className="px-4 sm:px-8 pt-2 flex justify-end">
        <button
          type="button"
          onClick={onRestore}
          className="text-[11px] font-medium text-[#1769FF] hover:underline cursor-pointer"
        >
          Show {selectedModeObj.label} banner
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-8 pt-3">
      <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-r from-[#E6F0FF] via-[#EFF6FF] to-[#E5FAFF] border border-[#1769FF]/20 px-4 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2.5 animate-soft-rise">
        <div className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#101B3D]">
          <span className="w-7 h-7 rounded-xl bg-white/90 border border-[#1769FF]/15 text-[#1769FF] flex items-center justify-center shadow-2xs shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
            </svg>
          </span>
          <span className="font-medium leading-snug">{selectedModeObj.banner}</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {mode === "teach-back" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {rubric.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onToggleRubricItem(r.id)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                    r.checked
                      ? "bg-[#18C78E]/15 border-[#18C78E]/40 text-[#0B5E42]"
                      : "bg-white/80 border-[#1769FF]/15 text-[#65738B] hover:text-[#101B3D]"
                  }`}
                >
                  {r.checked ? "✓ " : "○ "}
                  {r.label}
                </button>
              ))}
            </div>
          )}

          {mode === "quiz" && (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tabular-nums">
              <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#F59E0B]/30 text-[#101B3D]">
                Score: {quizScore?.correct || 0}/{quizScore?.total || 0}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#18C78E]/30 text-[#101B3D]">
                Streak: {quizScore?.streak || 0}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss mode banner"
            title="Dismiss banner"
            className="p-1 rounded-full text-[#65738B] hover:text-[#101B3D] hover:bg-white/70 transition cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}