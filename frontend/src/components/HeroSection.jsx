import React from "react";
import AvatarMascot from "./AvatarMascot";

export default function HeroSection({ selectedLangLabel, isVoiceActive }) {
  return (
    <section className="pt-4 pb-6 sm:pt-7 sm:pb-8 flex flex-col items-center text-center animate-soft-rise">
      <div className="mb-4 p-3 rounded-3xl bg-white/80 border border-[#1769FF]/15 shadow-lg shadow-[#1769FF]/8">
        <AvatarMascot size="lg" active={isVoiceActive} float />
      </div>

      <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#101B3D] leading-tight">
        Hello, I'm{" "}
        <span className="bg-gradient-to-r from-[#1769FF] to-[#00C8F0] bg-clip-text text-transparent">
          Avatar.
        </span>
      </h1>

      <p className="mt-3 text-sm sm:text-base text-[#65738B] max-w-xl leading-relaxed">
        Ask · Learn · Grow — Start a browser voice session in{" "}
        <span className="font-semibold text-[#101B3D]">{selectedLangLabel}</span>, upload notes, or pick a card below.
      </p>
    </section>
  );
}