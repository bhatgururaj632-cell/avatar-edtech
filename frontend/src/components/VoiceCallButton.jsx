import React from "react";

export default function VoiceCallButton({ callStatus, disabled, onStartCall, onEndCall }) {
  if (callStatus === "idle") {
    return (
      <button
        type="button"
        onClick={onStartCall}
        disabled={disabled}
        title="Start a browser voice session"
        className="h-10 px-4 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#1769FF] to-[#0B4FD6] hover:brightness-110 active:scale-[0.99] text-white shadow-md shadow-[#1769FF]/25 flex items-center justify-center gap-2 shrink-0 transition cursor-pointer disabled:opacity-50"
      >
        <svg
          className="w-4 h-4 text-[#00C8F0] shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
        </svg>
        <span>Start Voice</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onEndCall}
      className="h-10 px-4 rounded-full text-xs sm:text-[13px] font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/25 flex items-center justify-center gap-2 shrink-0 animate-pulse transition cursor-pointer"
    >
      <span className="w-2.5 h-2.5 rounded-xs bg-white inline-block" />
      <span>{callStatus === "connecting" ? "Connecting..." : "End Call"}</span>
    </button>
  );
}