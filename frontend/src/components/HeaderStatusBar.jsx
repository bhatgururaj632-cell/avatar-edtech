import React, { useEffect, useRef, useState } from "react";
import AvatarMascot from "./AvatarMascot";

export default function HeaderStatusBar({
  sidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  status,
  callStatus,
  languages,
  language,
  selectedLangObj,
  onSelectLanguage,
  voiceOn,
  onToggleVoice,
}) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const voiceConnected = callStatus === "connected";

  return (
    <header className="h-16 shrink-0 border-b border-[#1769FF]/12 bg-white/85 backdrop-blur-md px-3.5 sm:px-6 flex items-center justify-between gap-2 z-30">
      {/* Left: Sidebar Toggle & Compact Brand when collapsed */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-full text-[#101B3D] hover:bg-[#F4F8FF] border border-slate-200/80 transition cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onToggleDesktopSidebar}
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          aria-label="Toggle desktop sidebar"
          className="hidden lg:inline-flex p-2 rounded-full text-[#65738B] hover:text-[#101B3D] hover:bg-[#F4F8FF] border border-slate-200/80 transition cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {!sidebarOpen && (
          <div className="hidden lg:flex items-center gap-2">
            <AvatarMascot size="sm" active={voiceConnected} />
            <span className="font-display text-base font-extrabold tracking-tight text-[#101B3D]">
              AVATAR
            </span>
          </div>
        )}
      </div>

      {/* Right: Rounded Pill Status Indicators & Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap justify-end">
        {/* AI provider status */}
        <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[#F4F8FF] text-[#101B3D] border border-[#1769FF]/15 shadow-2xs">
          <span
            className={`w-2 h-2 rounded-full ${
              status.aiConfigured ? "bg-[#18C78E]" : "bg-[#F59E0B]"
            }`}
          />
          <span>{status.aiConfigured ? `AI: ${status.provider}` : "Local reply mode"}</span>
        </span>

        {/* Browser voice status */}
        <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[#F4F8FF] text-[#101B3D] border border-[#1769FF]/15 shadow-2xs">
          <span
            className={`w-2 h-2 rounded-full ${
              voiceConnected
                ? "bg-[#18C78E] animate-ping"
                : "bg-[#F59E0B]"
            }`}
          />
          <span>
            {voiceConnected ? "Browser voice ready" : "Browser voice"}
          </span>
        </span>

        {/* Language Selector Pill */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setLangMenuOpen((o) => !o)}
            aria-expanded={langMenuOpen}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-[#F4F8FF] text-[#101B3D] border border-slate-200/90 shadow-2xs transition cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#00C8F0]" />
            <span>{selectedLangObj.label}</span>
            <svg
              className={`w-3.5 h-3.5 text-[#65738B] transition-transform duration-200 ${
                langMenuOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {langMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-[#071A45]/10 p-1.5 z-50 animate-soft-rise">
              <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#65738B]">
                Voice & Tutor Language
              </div>
              {languages.map((l) => {
                const selected = l.code === language;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      onSelectLanguage(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition cursor-pointer ${
                      selected
                        ? "bg-[#1769FF]/10 text-[#1769FF] font-semibold"
                        : "text-[#101B3D] hover:bg-[#F4F8FF]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 text-center text-[10px] font-bold px-1 py-0.5 rounded-md bg-[#F4F8FF] text-[#1769FF]">
                        {l.short}
                      </span>
                      <span>{l.label}</span>
                    </div>
                    {selected && <span className="text-[#1769FF] font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Voice On / Muted Pill Control */}
        <button
          type="button"
          onClick={onToggleVoice}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border shadow-2xs transition cursor-pointer ${
            voiceOn
              ? "bg-[#1769FF]/10 border-[#1769FF]/25 text-[#1769FF] hover:bg-[#1769FF]/15"
              : "bg-slate-100 border-slate-200 text-[#65738B] hover:bg-slate-200/70"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              voiceOn ? "bg-[#18C78E]" : "bg-slate-400"
            }`}
          />
          <span>{voiceOn ? "Voice On" : "Muted"}</span>
        </button>
      </div>
    </header>
  );
}