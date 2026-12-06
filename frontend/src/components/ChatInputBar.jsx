import React, { useEffect, useRef, useState } from "react";
import VoiceCallButton from "./VoiceCallButton";

export default function ChatInputBar({
  modes,
  mode,
  selectedModeObj,
  onSelectMode,
  selectedLangLabel,
  inputText,
  onChangeInput,
  onSubmit,
  onAttachClick,
  callStatus,
  onStartCall,
  onEndCall,
  loading,
  error,
  onDismissError,
}) {
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const modeRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (modeRef.current && !modeRef.current.contains(e.target)) {
        setModeMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div className="shrink-0 px-3.5 sm:px-8 pb-4 pt-2 bg-gradient-to-t from-[#F4F8FF] via-[#F4F8FF]/95 to-transparent">
      <div className="max-w-4xl mx-auto">
        {error && (
          <div className="mb-2.5 px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center justify-between gap-3 animate-soft-rise">
            <span>{error}</span>
            <button
              type="button"
              onClick={onDismissError}
              className="text-rose-700 hover:text-rose-950 font-semibold text-xs cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="rounded-3xl sm:rounded-full bg-white/95 backdrop-blur-md border border-[#1769FF]/18 focus-within:border-[#1769FF] focus-within:ring-4 focus-within:ring-[#1769FF]/10 shadow-lg shadow-[#071A45]/8 p-2 flex flex-wrap sm:flex-nowrap items-center gap-2 transition-all"
        >
          {/* Attachment / Plus Button */}
          <button
            type="button"
            onClick={onAttachClick}
            title="Upload notes or study file"
            aria-label="Upload notes or study file"
            className="w-10 h-10 rounded-full bg-[#F4F8FF] hover:bg-[#1769FF]/10 text-[#101B3D] hover:text-[#1769FF] border border-[#1769FF]/15 flex items-center justify-center text-lg font-semibold shrink-0 transition cursor-pointer"
          >
            +
          </button>

          {/* Guided Explain Mode Selector */}
          <div className="relative shrink-0" ref={modeRef}>
            <button
              type="button"
              onClick={() => setModeMenuOpen((o) => !o)}
              aria-expanded={modeMenuOpen}
              className="h-10 px-3.5 rounded-full text-xs font-semibold bg-[#F4F8FF] hover:bg-[#1769FF]/10 text-[#101B3D] border border-[#1769FF]/15 flex items-center gap-2 transition cursor-pointer"
            >
              <span className={`w-2 h-2 rounded-full ${selectedModeObj.dotColor}`} />
              <span>{selectedModeObj.label}</span>
              <svg
                className={`w-3.5 h-3.5 text-[#65738B] transition-transform duration-200 ${
                  modeMenuOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {modeMenuOpen && (
              <div className="absolute bottom-12 left-0 w-68 rounded-2xl bg-white border border-slate-200/90 shadow-xl shadow-[#071A45]/12 p-1.5 z-50 animate-soft-rise">
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#65738B]">
                  Learning Mode
                </div>
                {modes.map((m) => {
                  const selected = m.id === mode;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        onSelectMode(m.id);
                        setModeMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition cursor-pointer ${
                        selected
                          ? "bg-[#1769FF]/10 text-[#101B3D]"
                          : "text-[#101B3D] hover:bg-[#F4F8FF]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${m.dotColor}`} />
                          <span>{m.label}</span>
                        </span>
                        {selected && <span className="text-[#1769FF] font-bold">✓</span>}
                      </div>
                      <div className="text-[11px] text-[#65738B] mt-0.5 pl-4">{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Question Input Field */}
          <input
            value={inputText}
            onChange={(e) => onChangeInput(e.target.value)}
            placeholder={`Type a question or click Live Voice Call (${selectedLangLabel})...`}
            className="flex-1 min-w-[160px] bg-transparent px-2.5 py-2 text-sm text-[#101B3D] placeholder:text-[#65738B] focus:outline-none"
          />

          {/* Live Voice Call Button + Send Button */}
          <div className="flex items-center gap-2 ml-auto sm:ml-0">
            <VoiceCallButton
              callStatus={callStatus}
              disabled={loading}
              onStartCall={onStartCall}
              onEndCall={onEndCall}
            />

            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              title="Send message"
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#071A45] hover:bg-[#1769FF] disabled:bg-slate-200 text-white disabled:text-slate-400 flex items-center justify-center shrink-0 shadow-xs transition cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}