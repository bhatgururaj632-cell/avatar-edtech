import React, { useEffect, useMemo, useRef, useState } from "react";

const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");

const MODES = [
  {
    id: "explain",
    label: "Guided Explain",
    tag: "EXPLAIN",
    desc: "Analogy first, core intuition second, plus check question",
    dotColor: "bg-[#FF6A2B]",
    banner: "Guided Explain Mode — Analogy-first explanations with step-by-step intuition checks.",
  },
  {
    id: "teach-back",
    label: "Teach-Back",
    tag: "TEACH-BACK",
    desc: "Explain aloud and get coached on conceptual gaps",
    dotColor: "bg-emerald-600",
    banner: "Teach-Back Mode — Explain the concept aloud and get help finding gaps in your understanding.",
  },
  {
    id: "quiz",
    label: "Active Quiz",
    tag: "QUIZ",
    desc: "One focused question at a time",
    dotColor: "bg-amber-600",
    banner: "Active Quiz Mode — Practise recall with one question at a time.",
  },
];

const LANGUAGES = [
  { code: "en-IN", short: "EN", label: "English (India)" },
  { code: "kn-IN", short: "KN", label: "Kannada (\u0C95\u0CA8\u0CCD\u0CA8\u0CA1)" },
  { code: "hi-IN", short: "HI", label: "Hindi (\u0939\u093F\u0928\u094D\u0926\u0940)" },
  { code: "ta-IN", short: "TA", label: "Tamil (தமிழ்)" },
  { code: "te-IN", short: "TE", label: "Telugu (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41)" },
];

const STARTER_CARDS = [
  {
    title: "Deadlocks & Prevention",
    domain: "Operating Systems",
    subtitle: "Analogy & 4 conditions",
    topic: "Deadlocks & Prevention (OS)",
    mode: "explain",
    prompt: "Explain deadlocks using a real-world analogy and check my understanding.",
  },
  {
    title: "Teach-Back: Recursion",
    domain: "Data Structures",
    subtitle: "Explain aloud to Avatar",
    topic: "Recursion & Call Stack",
    mode: "teach-back",
    prompt: "I want to explain how the call stack handles recursion in my own words.",
  },
  {
    title: "Quiz: Ohm's Law & Dividers",
    domain: "Electronics",
    subtitle: "Rapid active recall test",
    topic: "Ohm's Law & Voltage Dividers",
    mode: "quiz",
    prompt: "Quiz me on Ohm's Law and voltage dividers one multiple-choice question at a time with options A, B, C, and D.",
  },
  {
    title: "Big-O Time Complexity",
    domain: "Algorithms",
    subtitle: "Compare O(n log n) vs O(n\u00B2)",
    topic: "Time Complexity & Big-O",
    mode: "explain",
    prompt: "Help me intuitively understand why O(n log n) beats O(n squared) with a short Python example.",
  },
];

const DEFAULT_RUBRIC = [
  { id: "intuition", label: "Core Intuition", checked: false },
  { id: "analogy", label: "Real-World Analogy", checked: false },
  { id: "terms", label: "Key Terminology", checked: false },
  { id: "edges", label: "Edge Cases & Limits", checked: false },
];

function createNewSession(topic = "Deadlocks & Prevention (OS)", mode = "explain") {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 5),
    title: topic,
    topic,
    mode,
    messages: [],
    quizScore: { correct: 0, total: 0, streak: 0 },
    rubric: DEFAULT_RUBRIC.map((r) => ({ ...r })),
    updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

function extractMcqOptions(text) {
  const lines = text.split("\n");
  const options = [];
  const remainingLines = [];

  for (const line of lines) {
    const match = line.trim().match(/^(?:\*\*)?([A-D])(?:\*\*)?[\)\.\:\-]\s+(.+)$/);
    if (match) {
      options.push({ key: match[1], label: match[2].replace(/\*\*/g, "").trim() });
    } else {
      remainingLines.push(line);
    }
  }

  return options.length >= 2
    ? { options, cleanText: remainingLines.join("\n").trim() }
    : { options: [], cleanText: text };
}

// Editorial Agency Illustration inspired by the reference image (Walking Placard Learners + Companion Cat)
function EditorialPlacardIllustration() {
  return (
    <svg
      viewBox="0 0 540 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[440px] h-auto select-none mx-auto"
      aria-label="AVATAR Editorial Illustration"
    >
      {/* Left Walking Companion Cat */}
      <g transform="translate(26, 136)">
        <path d="M 10 35 C 0 28, -2 16, 6 12" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="34" cy="40" rx="22" ry="12" fill="#FF6A2B" stroke="#141414" strokeWidth="2.5" />
        <circle cx="55" cy="28" r="11" fill="#FF6A2B" stroke="#141414" strokeWidth="2.5" />
        <polygon points="47,20 49,10 55,18" fill="#FF6A2B" stroke="#141414" strokeWidth="2.2" />
        <polygon points="57,18 62,10 64,20" fill="#FF6A2B" stroke="#141414" strokeWidth="2.2" />
        <circle cx="59" cy="27" r="1.8" fill="#141414" />
        <path d="M 20 50 L 16 68 M 30 51 L 32 68 M 44 50 L 42 68 M 52 48 L 58 66" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
        <path d="M 24 34 L 27 42 M 33 33 L 35 42 M 41 34 L 43 41" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Left Character Carrying 'AVA' Sign */}
      <g transform="translate(150, 14)">
        {/* Legs */}
        <path d="M 42 126 L 26 184 L 14 188" stroke="#141414" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 42 126 L 26 184" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <path d="M 56 126 L 72 184 L 84 188" stroke="#141414" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 56 126 L 72 184" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        {/* Torso */}
        <rect x="33" y="54" width="32" height="74" rx="12" fill="#FF6A2B" stroke="#141414" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="49" cy="34" r="14" fill="#F6C3B0" stroke="#141414" strokeWidth="2.5" />
        <path d="M 35 30 C 36 16, 62 16, 63 30 C 57 24, 42 24, 35 30 Z" fill="#6E2C1B" stroke="#141414" strokeWidth="2" />
        {/* Sunglasses */}
        <rect x="44" y="29" width="16" height="6" rx="2" fill="#141414" />
        {/* Placard Board 'AVA' */}
        <g transform="rotate(-3 52 92)">
          <rect x="10" y="64" width="84" height="54" rx="4" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
          <text x="52" y="99" textAnchor="middle" fill="#FF6A2B" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="24" letterSpacing="1">
            AVA
          </text>
        </g>
        {/* Holding Hand */}
        <circle cx="88" cy="90" r="6" fill="#F6C3B0" stroke="#141414" strokeWidth="2.2" />
      </g>

      {/* Right Character Carrying 'TAR' Sign */}
      <g transform="translate(274, 16)">
        {/* Legs in Burnt Orange Trousers */}
        <path d="M 44 124 L 30 182 L 18 186" stroke="#141414" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 44 124 L 30 182" stroke="#FF6A2B" strokeWidth="7" strokeLinecap="round" />
        <path d="M 58 124 L 74 182 L 86 186" stroke="#141414" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 58 124 L 74 182" stroke="#FF6A2B" strokeWidth="7" strokeLinecap="round" />
        {/* Torso */}
        <rect x="35" y="54" width="32" height="72" rx="12" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
        {/* Hair & Head */}
        <path d="M 35 28 C 32 42, 34 54, 40 58 L 62 58 C 66 50, 66 36, 62 26 Z" fill="#6E2C1B" stroke="#141414" strokeWidth="2.2" />
        <circle cx="48" cy="33" r="13" fill="#F6C3B0" stroke="#141414" strokeWidth="2.5" />
        <circle cx="44" cy="32" r="1.8" fill="#141414" />
        {/* Graduation Cap Mini Accent */}
        <polygon points="48,10 31,17 48,23 65,17" fill="#141414" />
        {/* Placard Board 'TAR' */}
        <g transform="rotate(3 54 90)">
          <rect x="12" y="62" width="84" height="54" rx="4" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
          <text x="54" y="97" textAnchor="middle" fill="#FF6A2B" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="24" letterSpacing="1">
            TAR
          </text>
        </g>
        {/* Holding Hands */}
        <circle cx="16" cy="90" r="6" fill="#F6C3B0" stroke="#141414" strokeWidth="2.2" />
        <circle cx="78" cy="68" r="5.5" fill="#F6C3B0" stroke="#141414" strokeWidth="2.2" />
      </g>

      {/* Right Walking Tuxedo Cat */}
      <g transform="translate(425, 134)">
        <path d="M 62 34 C 72 24, 74 14, 66 10" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="38" cy="40" rx="22" ry="12" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
        <path d="M 32 29 C 38 29, 44 33, 44 40 L 28 40 Z" fill="#141414" />
        <circle cx="17" cy="28" r="11" fill="#FFFFFF" stroke="#141414" strokeWidth="2.5" />
        <path d="M 8 24 C 12 18, 19 18, 22 25 Z" fill="#141414" />
        <polygon points="9,20 11,10 17,18" fill="#141414" />
        <polygon points="19,18 24,10 26,20" fill="#141414" />
        <circle cx="13" cy="27" r="1.8" fill="#141414" />
        <path d="M 20 50 L 14 68 M 28 51 L 28 68 M 44 50 L 42 68 M 52 48 L 58 66" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function RichMessageBody({ text }) {
  const [copiedBlock, setCopiedBlock] = useState(null);

  const segments = useMemo(() => {
    const parts = [];
    const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: "text", content: text.slice(lastIndex, match.index) });
      }
      parts.push({ type: "code", lang: match[1] || "code", content: match[2].trimEnd() });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push({ type: "text", content: text.slice(lastIndex) });
    }
    return parts;
  }, [text]);

  function renderInline(line, keyPrefix) {
    const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\$[^$]+\$)/g);
    return tokens.map((tok, idx) => {
      if (tok.startsWith("**") && tok.endsWith("**")) {
        return (
          <strong key={`${keyPrefix}_${idx}`} className="font-bold text-[#141414]">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      if (tok.startsWith("`") && tok.endsWith("`")) {
        return (
          <code
            key={`${keyPrefix}_${idx}`}
            className="px-1.5 py-0.5 mx-0.5 rounded bg-[#EEF2F7] text-[#C83E06] font-mono text-xs border border-[#FF6A2B]/25"
          >
            {tok.slice(1, -1)}
          </code>
        );
      }
      if (tok.startsWith("$") && tok.endsWith("$")) {
        return (
          <span
            key={`${keyPrefix}_${idx}`}
            className="px-1.5 py-0.5 mx-0.5 rounded bg-[#141414] text-[#FFFFFF] font-mono text-xs"
          >
            {tok.slice(1, -1)}
          </span>
        );
      }
      return <React.Fragment key={`${keyPrefix}_${idx}`}>{tok}</React.Fragment>;
    });
  }

  return (
    <div className="space-y-2 text-sm leading-relaxed text-[#1E1E1E]">
      {segments.map((seg, sIdx) => {
        if (seg.type === "code") {
          const isCopied = copiedBlock === sIdx;
          return (
            <div key={sIdx} className="rounded-2xl overflow-hidden border-2 border-[#141414] bg-[#141414] text-[#FFFFFF] my-2.5">
              <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#222222] text-[11px] text-[#E5C9C7] border-b border-white/10">
                <span className="font-mono uppercase tracking-wider text-[#FF7A45]">{seg.lang}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(seg.content);
                    setCopiedBlock(sIdx);
                    setTimeout(() => setCopiedBlock(null), 1600);
                  }}
                  className="text-[11px] font-semibold text-white/80 hover:text-white transition cursor-pointer"
                >
                  {isCopied ? "Copied" : "Copy code"}
                </button>
              </div>
              <pre className="p-3.5 text-xs font-mono overflow-x-auto leading-relaxed text-[#FFFFFF]">
                <code>{seg.content}</code>
              </pre>
            </div>
          );
        }

        const lines = seg.content.split("\n");
        return (
          <div key={sIdx} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lIdx} className="h-1" />;
              if (trimmed.startsWith("### ")) {
                return (
                  <h4 key={lIdx} className="font-grotesk text-sm font-bold text-[#141414] pt-1">
                    {renderInline(trimmed.slice(4), `${sIdx}_${lIdx}`)}
                  </h4>
                );
              }
              if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A2B] mt-2 shrink-0" />
                    <span>{renderInline(trimmed.slice(2), `${sIdx}_${lIdx}`)}</span>
                  </div>
                );
              }
              return <p key={lIdx}>{renderInline(line, `${sIdx}_${lIdx}`)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}


// On-device tutor. Only load the runtime and weights after consent.
let tutorModel;
async function prepareTutor(progress) {
  if(tutorModel) return;
  const url = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js';
  const {pipeline,env}=await import(/* @vite-ignore */ url);
  env.allowLocalModels=false;
  tutorModel=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
    dtype:'q4',device:'wasm',progress_callback:e=>{
      if(e.status==='progress' && e.file.endsWith('.onnx')) progress('Downloading '+Math.round(e.progress)+'%');
    }
  });
}
async function askLocal(messages,topic,mode,language,notes){
  const task=mode==='quiz'?'Ask one quiz question or check the previous answer.':mode==='teach-back'?'Check the explanation and give constructive feedback.':'Answer the latest question clearly with an example.';
  const history=messages.slice(-5).map(m=>({role:m.role,content:m.content.slice(0,1200)}));
  const result=await tutorModel([{role:'system',content:'You are Avatar, a helpful tutor. '+task+' Answer in '+language+'. Topic if relevant: '+topic+'. Say when unsure. Study notes: '+notes.slice(0,1800)},...history],{max_new_tokens:320,do_sample:false});
  const reply=result[0].generated_text.at(-1).content;
  if(!reply?.trim()) throw Error('No reply. Try a shorter question.');
  return {reply};
}
const subjects=['Mathematics','Physics','Biology','Computing','Chemistry','English'];
const marks=['M3 19L10 4h4l7 15H3 M7 12h10','M12 2v20M2 12h20M5 5l14 14M5 19L19 5','M4 3c0 12 16 6 16 18M20 3c0 12-16 6-16 18M5 6h14M5 18h14','M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18','M9 3h6M10 3v7L4 20h16l-6-10V3M7 15h10','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'];
const lessons=['Photosynthesis','Ohm’s Law','Deadlocks & Prevention (OS)','Gravity','Fractions','Probability'];
const ridge='M-180 530 C150 245 327 720 710 567 S1100 398 1250 535 S1530 590 1620 430';
function Waves(){
 return <svg aria-hidden="true" className="waves" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
 <defs><radialGradient id="veil"><stop offset="35%" stopColor="white" stopOpacity="0"/><stop offset="100%" stopColor="white"/></radialGradient>
 <mask id="quiet"><rect width="1440" height="900" fill="url(#veil)"/></mask></defs>
 <g mask="url(#quiet)" opacity=".72">{Array.from({length:12},(_,i)=>{
 const y=[-40,48,115,194,265,325,400,462,531,602,686,765][i];
 return <path key={i} stroke={i%3?'#94a3b8':'#5b6b8c'} opacity={i<6?.42:.76} strokeWidth="1.4"
 style={{animationDuration:18+i+'s',animationDelay:-i*3.4+'s',animationDirection:i%2?'reverse':'normal'}}
 d={'M-180 '+y+' C150 '+(y-235+i*9)+' 330 '+(y+240-i*5)+' 710 '+(y+50)+' S1100 '+(y-155+i*10)+' 1250 '+(y+15)+' S1530 '+(y+80)+' 1620 '+(y-90)}/>
 })}</g>
 <g className="ridge"><path d={ridge} stroke="#ff6a2b" strokeWidth="1.9"/><circle r="5" fill="#ff6a2b" style={{offsetPath:'path("'+ridge+'")'}}/></g></svg>
}
function Landing({open}){
 const [menu,setMenu]=useState(false), [idx,select]=useState(1);
 const drag=useRef(0);
 return <main className="avhome" id="home">
 <section className="sky"><Waves/>
 <nav><a href="#home" className="brand"><i/>Avatar</a>
 <div className={menu?'links shown':'links'} onClick={()=>setMenu(false)}>
 <a href="#lessons">Lessons ↘</a><a href="#guide">How it works</a><a href="#faq">FAQ</a>
 </div>
 <button className="pill small" onClick={()=>open()}>Open tutor ↗</button>
 <button aria-label="Menu" aria-expanded={menu} className="hamb" onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></nav>
 <div className="pitch"><small>Personal study companion</small>
 <h1>Make every concept click.</h1>
 <p>Ask a question, explain it back, or take a quick quiz.<br/> Learn at your own pace with Avatar.</p>
 <div className="actions"><button className="pill" onClick={()=>open('General studies')}>Start learning free</button>
 <a className="pill ghost" href="#lessons">Explore lessons <span>↓</span></a></div></div>
 <footer><small>Explore subjects</small><div>{subjects.map((s,i)=><button key={s} onClick={()=>open(s)}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={marks[i]}/></svg>{s}</button>)}</div></footer>
 </section>
 <section className="catalog" id="lessons"><small>Lesson library</small><h2>Pick a starting point.</h2>
 <div className="orbit" onPointerDown={e=>drag.current=e.clientX} onPointerUp={e=>{const dx=e.clientX-drag.current;if(Math.abs(dx)>32)select(idx-Math.sign(dx))}}>
 {lessons.map((s,i)=>{const n=((i-idx)%6+9)%6-3;
 return <button key={s} style={{'--n':n,background:['#dce6df','#ffdfcd','#dae2ee','#e7def0','#f4e9d4','#e4e5ea'][i],opacity:Math.abs(n)>2?0:1}} tabIndex={n===0?0:-1} onClick={e=>{if(e.detail&&Math.abs(e.clientX-drag.current)>32)return;open(s)}}>
 <svg viewBox="-110 -110 220 220" fill="none" stroke="currentColor" strokeWidth=".9">{Array.from({length:24},(_,k)=><ellipse key={k} rx={90-k*(i%3)} ry={20+i*6} transform={'rotate('+k*(5+i)+') translate('+Math.sin(k/5)*16+' 0)'}/>)}</svg>{s}</button>})}</div>
 <div className="steps"><button aria-label="Previous lesson" onClick={()=>select(idx-1)}>←</button><span aria-live="polite">{((idx%6+6)%6)+1} / 6</span><button aria-label="Next lesson" onClick={()=>select(idx+1)}>→</button></div></section>
 <section id="guide"><small>How it works</small><h2>One idea, three ways to learn.</h2>{['Guided Explain|Break a topic into simple examples.','Teach-Back|Explain it in your own words and check for gaps.','Active Quiz|Test yourself one question at a time.'].map((s,i)=><button key={s} onClick={()=>open('Ohm’s Law',['explain','teach-back','quiz'][i])}><small>0{i+1}</small><strong>{s.split('|')[0]}</strong>{s.split('|')[1]} ↗</button>)}</section>
 <section id="faq"><h2>Common questions</h2>
 <details><summary>Is Avatar free?</summary>Yes. Try built-in English lessons or enable Device AI inside the tutor. The optional model downloads several hundred MB and needs sufficient memory. Data charges may apply.</details>
 <details><summary>What can I ask?</summary>Built-in practice covers selected topics and an Ohm’s Law quiz. Device AI can try other questions and use notes. It can make mistakes, especially with calculations and other languages.</details>
 <details><summary>Where are my chats saved?</summary>Recent sessions stay in this browser. Device AI processes typed questions locally. Practice mode sends questions and notes to the Avatar server. Voice features depend on your browser.</details>
 <a href="#home">Back to top ↑</a></section></main>
}

const theme=<style>{`@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700&family=JetBrains+Mono&family=Instrument+Serif&display=swap');
.avhome,.avatar-shell.avatar-shell{background:#eef2f7!important;color:#141a24;font-family:Inter,sans-serif}
.avatar-shell .avatar-header,.avatar-shell .avatar-dock{background:#f9fbff;border-color:#ccd5df}
.avhome *{box-sizing:border-box}
.avhome button,.avatar-shell button{cursor:pointer}
.avhome a{color:inherit;text-decoration:none}
.avhome .sky{height:100svh;min-height:740px;position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(#eef2f7,#e6ebf2)}
.waves{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
.waves g[mask] path,.ridge{animation:drifting 24s ease-in-out -6s infinite}
.ridge{filter:drop-shadow(0 0 8px #ff6a2b99)}
.ridge circle{animation:traveller 26s ease-in-out -6s infinite}
.freeze .waves *,.waves.freeze *{animation-play-state:paused!important}
@keyframes drifting{0%,100%{transform:translate(-3%,6px)}50%{transform:translate(3%,-9px)}}
@keyframes traveller{0%,100%{offset-distance:45%}50%{offset-distance:54%}}
.avhome nav,.links,.brand,.actions,.avhome footer div,.avhome footer button,.steps{display:flex;align-items:center;justify-content:center;gap:32px}
.avhome nav{position:relative;z-index:4;margin:auto;width:90%;max-width:1280px;justify-content:space-between;padding:25px 0;font-size:15px;font-weight:500}
.links{color:#475569}.links a:hover{color:black}
.brand{font:700 28px 'Instrument Sans',sans-serif;letter-spacing:-1px;gap:10px}
.brand i{border:2px solid #ff6a2b;border-radius:50%;padding:8px}
.brand i:before{content:'';display:block;width:8px;height:8px;border-radius:50%;background:#ff6a2b}
.avhome .pill{display:inline-flex;justify-content:center;gap:14px;align-items:center;background:#ff6a2b;color:white;padding:15px 30px;border-radius:60px;font:500 16px Inter,sans-serif;transition:.25s}
.avhome .small{padding:11px 20px;font-size:15px}
.avhome .pill:hover{background:#e55920;transform:scale(1.03)}
.avhome .ghost,.avhome .ghost:hover{background:transparent;color:#334155;border:1px solid #94a3b8}
.avhome .ghost:hover{border-color:#141a24}
.hamb{display:none}
.pitch,.avhome footer{position:absolute;text-align:center;width:100%}
.pitch{top:21%;padding:0 22px}
.avhome small,.steps{font:12px 'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.16em;color:#475569}
.pitch h1{font:700 clamp(40px,5vw,68px)/1.05 'Instrument Sans',sans-serif;letter-spacing:-.055em;margin:19px auto}
.pitch p{font:400 20px/1.55 Inter,sans-serif;color:#475569;margin:0 auto 30px;max-width:640px}
.actions{gap:14px}
.pitch>*{animation:rise .8s ease-out backwards}
.pitch p{animation-delay:.2s}.actions{animation-delay:.4s}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
.avhome footer{bottom:0;padding:28px 12px 42px;background:#eef2f7df;border-top:1px solid #94a3b844}
.avhome footer small{font-size:10px}
.avhome footer div{margin:20px auto 0;gap:4vw;flex-wrap:wrap}
.avhome footer button{font:700 21px 'Instrument Sans',sans-serif;letter-spacing:-.04em;color:#69798e;gap:7px}
.avhome footer button:hover{color:black}
.avhome section:not(.sky){padding:90px 9vw;overflow:hidden}
.avhome h2{font:400 clamp(43px,6vw,80px)/1 'Instrument Serif',Georgia,serif;letter-spacing:-.035em;margin:18px 0 45px}
.catalog{text-align:center;background:#fafaf7}
.orbit{position:relative;height:400px;touch-action:pan-y}
.orbit button{position:absolute;left:50%;top:0;width:275px;height:320px;padding:25px;border-radius:22px;font:600 21px 'Instrument Sans',sans-serif;transform:translateX(calc(-50% + var(--n)*110%)) translateY(calc(var(--n)*var(--n)*28px)) rotate(calc(var(--n)*9deg));transition:.65s cubic-bezier(.16,1,.3,1);user-select:none}
.orbit svg{width:100%;margin-bottom:14px}
.steps button{font-size:22px;border:1px solid #94a3b8;width:46px;height:46px;border-radius:50%}
#guide{background:#141a24;color:white}
#guide small{color:#ff986b}
#guide button{display:grid;grid-template-columns:8% 35% auto;align-items:center;text-align:left;width:100%;padding:28px 0;border-top:1px solid #ffffff44}
#guide strong{font-size:24px}
#guide button:hover{color:#ff986b}
#faq details{border-top:1px solid #94a3b8;padding:24px 0;line-height:1.7}
#faq summary{font-weight:600;cursor:pointer;font-size:19px}
#faq a{display:inline-block;margin-top:40px}
.device{display:block;background:#141a24;color:white;padding:9px 16px;border-radius:30px;font:500 13px Inter,sans-serif;margin:6px auto;max-width:94%}
@media(max-width:760px){
.avhome .small,.links{display:none}.hamb{display:block;font-size:24px}
.links.shown{display:grid;position:absolute;top:78px;right:0;background:white;padding:22px;border-radius:16px;gap:18px}
.pitch{top:17%}.pitch h1{font-size:40px;max-width:345px}.pitch p{font-size:17px;max-width:380px}.pitch br{display:none}
.actions{flex-direction:column;gap:10px}.actions .pill{width:100%;max-width:380px}
.avhome footer{padding:19px 8px 28px}.avhome footer div{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 0}
.avhome footer button{font-size:clamp(12px,3.6vw,18px);gap:3px}.avhome footer svg{width:16px}
.waves{top:11%}.avhome .sky{min-height:820px}.waves g[mask]{opacity:.35}
#guide button{display:block}#guide strong{display:block;margin:8px 0}
.orbit button{width:235px;height:288px}.orbit{height:340px}
}
@media(prefers-reduced-motion:reduce){.avhome *{animation:none!important;transition:none!important}.ridge circle{offset-distance:51%}}`}</style>;
export default function App() {
 const [home,showHome]=useState(true);
 const [local,setLocal]=useState(false);
 const [progress,setProgress]=useState('');
 async function enable(){
   if(local){setLocal(false);return}
   if(!tutorModel&&!window.confirm('Download a free AI model (several hundred MB)? Use Wi-Fi. Answers run on this device and can be inaccurate.'))return;
   setProgress('Loading model…');setError('');
   try{await prepareTutor(setProgress);setLocal(true)}
   catch{setError('Could not load Device AI. Check memory and connection. Practice is still available.')}
   finally{setProgress('')}
 }
  const [sessions, setSessions] = useState(() => {
    try {
      const saved =
        localStorage.getItem("avatar_sessions_v10") ||
        localStorage.getItem("avatar_sessions_v9") ||
        localStorage.getItem("avatar_sessions_v8");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return [createNewSession()];
  });

  const [activeId, setActiveId] = useState(() => sessions[0]?.id || "");
  const [drawerTab, setDrawerTab] = useState(null); // null | 'sessions' | 'tools'
  const [language, setLanguage] = useState(LANGUAGES[0].code);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [modeMenuOpen, setModeMenuOpen] = useState(false);

  const [renamingId, setRenamingId] = useState(null);
  const [renameDraft, setRenameDraft] = useState("");
  const [copiedMsgIdx, setCopiedMsgIdx] = useState(null);
  const [selectedMcqByMsg, setSelectedMcqByMsg] = useState({});

  const [notes, setNotes] = useState("");
  const [notesFileName, setNotesFileName] = useState("");
  const [inputText, setInputText] = useState("");

  const [status, setStatus] = useState({
    aiConfigured: false,
    provider: "local-fallback",
  });
  const [loading, setLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState(null);
  const [voiceOn, setVoiceOn] = useState(true);
  const [error, setError] = useState("");

  const [callStatus, setCallStatus] = useState("idle");
  const speechRecognitionRef = useRef(null);
  const voiceSessionRef = useRef(false);
  const voiceSpeakingRef = useRef(false);
  const voiceSendRef = useRef(null);
  const voiceOnRef = useRef(true);
  const requestPendingRef = useRef(false);

  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const langDropdownRef = useRef(null);
  const modeDropdownRef = useRef(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeId) || sessions[0],
    [sessions, activeId]
  );

  const mode = activeSession?.mode || "explain";

  const selectedLangObj = useMemo(
    () => LANGUAGES.find((l) => l.code === language) || LANGUAGES[0],
    [language]
  );

  const selectedModeObj = useMemo(
    () => MODES.find((m) => m.id === mode) || MODES[0],
    [mode]
  );

  useEffect(() => {
    function handleOutside(e) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
      if (modeDropdownRef.current && !modeDropdownRef.current.contains(e.target)) {
        setModeMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("avatar_sessions_v10", JSON.stringify(sessions.slice(0, 15)));
    } catch {}
  }, [sessions]);

  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then((r) => r.json())
      .then((data) => setStatus(data))
      .catch(() => setError("The tutor is unreachable right now. Try refreshing in a moment."));
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [activeSession?.messages, loading, callStatus]);

  useEffect(
    () => () => {
      voiceSessionRef.current = false;
      speechRecognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
    },
    []
  );

  function updateActiveSession(updater) {
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? updater(s) : s))
    );
  }

  function setSessionMode(nextMode) {
    updateActiveSession((s) => ({ ...s, mode: nextMode }));
  }

  function handleNewChat(customTopic = "Deadlocks & Prevention (OS)", customMode = "explain") {
    stopAudio();
    endVoiceCall();
    const fresh = createNewSession(customTopic, customMode);
    setSessions((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setInputText("");
    setError("");
    setDrawerTab(null);
  }

  function handleDeleteSession(e, id) {
    e.stopPropagation();
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      if (filtered.length === 0) {
        const fresh = createNewSession();
        setActiveId(fresh.id);
        return [fresh];
      }
      if (id === activeSession.id) setActiveId(filtered[0].id);
      return filtered;
    });
  }

  function startRenameSession(e, s) {
    e.stopPropagation();
    setRenamingId(s.id);
    setRenameDraft(s.title);
  }

  function commitRenameSession(id) {
    const clean = renameDraft.trim();
    if (clean) {
      setSessions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, title: clean, topic: clean } : s))
      );
    }
    setRenamingId(null);
  }

  function handleExportSummary() {
    const lines = [
      `# AVATAR Study Summary — ${activeSession.topic}`,
      `- **Session Title:** ${activeSession.title}`,
      `- **Mode:** ${selectedModeObj.label}`,
      `- **Your messages:** ${activeSession.messages.filter((m) => m.role === "user").length}`,
      `- **Exported:** ${new Date().toLocaleString()}`,
      "",
      "---",
      "",
    ];

    activeSession.messages.forEach((m) => {
      lines.push(m.role === "user" ? `### Student\n${m.content}\n` : `### Avatar (${selectedModeObj.label})\n${m.content}\n`);
    });

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeSession.topic.replace(/[^a-z0-9]+/gi, "_").toLowerCase()}_notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || "").slice(0, 4000);
      setNotes(content);
      setNotesFileName(file.name);
      setDrawerTab("tools");
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function stopAudio() {
    window.speechSynthesis?.cancel();
    setSpeakingIdx(null);
  }

  function resumeVoiceListening() {
    voiceSpeakingRef.current = false;
    if (!voiceSessionRef.current || !speechRecognitionRef.current) return;
    window.setTimeout(() => {
      if (!voiceSessionRef.current || !speechRecognitionRef.current) return;
      try {
        speechRecognitionRef.current.start();
      } catch (err) {
        if (err.name !== "InvalidStateError") {
          setError("Voice input could not restart. End the voice session and try again.");
        }
      }
    }, 250);
  }

  function startVoiceCall() {
    if (callStatus !== "idle" || requestPendingRef.current) return;
    if (!window.isSecureContext) {
      setError("Microphone access requires HTTPS or localhost. You can still type a question.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser. Try a current version of Chrome or Edge.");
      return;
    }

    setError("");
    stopAudio();
    setCallStatus("connecting");
    voiceSessionRef.current = true;
    const recognition = new SpeechRecognition();
    recognition.lang = selectedLangObj.code;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    speechRecognitionRef.current = recognition;

    recognition.onstart = () => {
      if (speechRecognitionRef.current === recognition) setCallStatus("connected");
    };
    recognition.onresult = (event) => {
      if (speechRecognitionRef.current !== recognition || !voiceSessionRef.current || requestPendingRef.current) return;
      const transcript = event.results?.[event.resultIndex]?.[0]?.transcript?.trim();
      if (!transcript) return;
      voiceSpeakingRef.current = true;
      voiceSendRef.current?.(transcript, null, null, false, true);
    };
    recognition.onerror = (event) => {
      if (speechRecognitionRef.current !== recognition || event.error === "no-speech" || event.error === "aborted") return;
      voiceSessionRef.current = false;
      speechRecognitionRef.current = null;
      setCallStatus("idle");
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setError("Microphone access is blocked. Allow microphone access in your browser settings.");
      } else {
        setError(`Voice input failed (${event.error}). Check your microphone and try again.`);
      }
    };
    recognition.onend = () => {
      if (speechRecognitionRef.current === recognition && voiceSessionRef.current && !voiceSpeakingRef.current) resumeVoiceListening();
    };
    try {
      recognition.start();
    } catch (err) {
      voiceSessionRef.current = false;
      speechRecognitionRef.current = null;
      setCallStatus("idle");
      setError(err.name === "NotAllowedError"
        ? "Microphone access is blocked. Allow microphone access in your browser settings."
        : "Could not start voice input. Check your microphone and try again.");
    }
  }

  function endVoiceCall() {
    voiceSessionRef.current = false;
    voiceSpeakingRef.current = false;
    const recognition = speechRecognitionRef.current;
    speechRecognitionRef.current = null;
    recognition?.abort();
    setCallStatus("idle");
    stopAudio();
  }

  function speakReply(text, msgIndex = null) {
    if (!voiceOn && !voiceSessionRef.current && msgIndex === null) return;
    stopAudio();
    if (msgIndex !== null) setSpeakingIdx(msgIndex);

    if (!("speechSynthesis" in window)) {
      setSpeakingIdx(null);
      if (voiceSessionRef.current) {
        setError("Speech playback is not supported in this browser.");
        resumeVoiceListening();
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLangObj.code;
    utterance.rate = 1.02;
    utterance.onend = () => {
      setSpeakingIdx(null);
      if (voiceSessionRef.current) resumeVoiceListening();
    };
    utterance.onerror = () => {
      setSpeakingIdx(null);
      if (voiceSessionRef.current) {
        setError("Speech playback failed. Check that your browser has a voice for this language.");
        resumeVoiceListening();
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  async function sendMessage(text, overrideTopic = null, overrideMode = null, isQuizChoice = false, viaVoice = false) {
    const trimmed = text.trim();
    if (!trimmed || requestPendingRef.current) return;
    requestPendingRef.current = true;

    const currentTopic = overrideTopic || activeSession.topic;
    const currentMode = overrideMode || mode;

    setError("");
    stopAudio();

    const updatedMsgs = [...activeSession.messages, { role: "user", content: trimmed, viaVoice }];
    const syncedTitle = overrideTopic
      ? overrideTopic
      : activeSession.messages.length === 0
      ? currentTopic
      : activeSession.title;

    updateActiveSession((s) => ({
      ...s,
      topic: currentTopic,
      title: syncedTitle,
      mode: currentMode,
      messages: updatedMsgs,
      updatedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }));

    setInputText("");
    setLoading(true);

    try {
      const modeHint =
        currentMode === "quiz"
          ? `${trimmed}\n[Format note: When asking a multiple-choice question, list options clearly on separate lines as A) ..., B) ..., C) ..., D) ...]`
          : trimmed;

      const apiMessages = [...activeSession.messages, { role: "user", content: modeHint }];

      let data;
      if(local) data=await askLocal(apiMessages,currentTopic,currentMode,selectedLangObj.label,notes);
      else {
      const res = await fetch(`${API_BASE}/api/tutor/converse`, {
        method: "POST",
        signal: AbortSignal.timeout(45000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          mode: currentMode,
          notes,
          language: selectedLangObj.code,
          messages: apiMessages,
        }),
      });
      data = await res.json();
      if (!res.ok) throw new Error(data.error || "The tutor could not reply. Try again.");

      }
      const replyText = data.reply || "";
      const finalMsgs = [...updatedMsgs, { role: "assistant", content: replyText }];

      updateActiveSession((s) => {
        let nextQuiz = s.verifiedQuizScore || { correct: 0, total: 0, streak: 0 };
        if (typeof data.quizResult?.correct === "boolean") {
          const correct = data.quizResult.correct;
          nextQuiz = { total: nextQuiz.total + 1, correct: nextQuiz.correct + Number(correct), streak: correct ? nextQuiz.streak + 1 : 0 };
        }

        return {
          ...s,
          messages: finalMsgs,
          verifiedQuizScore: nextQuiz,
        };
      });

      if (voiceOnRef.current && (!viaVoice || voiceSessionRef.current)) speakReply(replyText, finalMsgs.length - 1);
      else if (viaVoice) resumeVoiceListening();
    } catch (err) {
      setError(err.name === "TimeoutError" ? "The tutor took too long to reply. Please try again." : err.message);
      if (viaVoice) resumeVoiceListening();
    } finally {
      requestPendingRef.current = false;
      setLoading(false);
    }
  }

  useEffect(() => { voiceSendRef.current = sendMessage; });

  if(home)return <>{theme}<Landing open={(topic,method)=>{if(topic)handleNewChat(topic,method);showHome(false);window.scrollTo(0,0)}}/></>;
  return (
    <div className="avatar-shell h-dvh w-full overflow-hidden text-[#252620] flex flex-col relative">
      {theme}
      <header className="avatar-header shrink-0 px-3 sm:px-8 flex items-center justify-between gap-2 z-30 relative">
        {/* Left White Pill Tabs ('Sessions' & 'Study Tools' — matching 'Work' & 'About us' pills) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerTab((t) => (t === "sessions" ? null : "sessions"))}
            className={`px-2 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition shadow-2xs cursor-pointer ${
              drawerTab === "sessions"
                ? "bg-[#141414] text-[#FFFFFF]"
                : "bg-[#FFFFFF] hover:bg-white text-[#141414] border border-[#141414]/10"
            }`}
          >
            Sessions ({sessions.length})
          </button>

          <button
            type="button"
            onClick={() => setDrawerTab((t) => (t === "tools" ? null : "tools"))}
            className={`px-2 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition shadow-2xs flex items-center gap-1.5 cursor-pointer ${
              drawerTab === "tools"
                ? "bg-[#141414] text-[#FFFFFF]"
                : "bg-[#FFFFFF] hover:bg-white text-[#141414] border border-[#141414]/10"
            }`}
          >
            <span>Study Tools</span>
            {notes && <span className="w-2 h-2 rounded-full bg-emerald-500" title="Syllabus Grounded" />}
          </button>

          <button
            type="button"
            onClick={() => handleNewChat()}
            title="Start new learning session"
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] text-[#141414] border border-[#141414]/10 transition cursor-pointer"
          >
            + New
          </button>
        </div>

        {/* Center Brand Wordmark ('AVATAR' in burnt orange — matching 'TWO 26') */}
        <button
          type="button"
          onClick={()=>{endVoiceCall();stopAudio();showHome(true);window.scrollTo(0,0)}} className="avatar-brand font-grotesk font-bold text-lg sm:text-2xl tracking-tight text-[#141A24] hover:opacity-85 transition select-none cursor-pointer"
        >
          ← Avatar
        </button>

        {/* Right Telemetry + Language Switcher + Black Pill CTA with Orange Dot */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden xl:flex flex-col items-end text-[10px] leading-tight font-medium text-[#141414]/75">
            <span className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${local ? "bg-black" : status.aiConfigured ? "bg-emerald-600" : "bg-amber-600"}`} />
              {local ? "Device AI" : status.aiConfigured ? `AI: ${status.provider}` : "Practice demo"}
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  callStatus === "connected" ? "bg-emerald-600 animate-ping" : "bg-amber-600"
                }`}
              />
              {callStatus === "connected" ? "Browser voice ready" : "Browser voice"}
            </span>
          </div>

          {/* Language Selector */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((o) => !o)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FFFFFF] hover:bg-white text-[#141414] border border-[#141414]/10 flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
            >
              <span className="text-[10px] font-bold text-[#FF6A2B]">{selectedLangObj.short}</span>
              <span className="hidden md:inline">{selectedLangObj.label}</span>
              <span className="text-[10px] opacity-60">▾</span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#FFFFFF] border-2 border-[#141414] shadow-xl p-1.5 z-50 animate-msg-in">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#141414]/50">
                  Language
                </div>
                {LANGUAGES.map((l) => {
                  const selected = l.code === language;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        endVoiceCall();
                        setLanguage(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition cursor-pointer ${
                        selected
                          ? "bg-[#141414] text-[#FFFFFF] font-semibold"
                          : "text-[#141414] hover:bg-[#EEF2F7]"
                      }`}
                    >
                      <span>{l.label}</span>
                      {selected && <span className="text-[#FF7A45]">✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Black Pill CTA with Orange Circle Dot (Matching 'Let's Talk 🟠') */}
          <button
            type="button"
            onClick={() => {
              const next = !voiceOn;
              voiceOnRef.current = next;
              setVoiceOn(next);
              if (!next) { stopAudio(); if (voiceSessionRef.current) resumeVoiceListening(); }
            }}
            className="pl-3.5 pr-1.5 py-1 rounded-full bg-[#141414] hover:bg-[#262626] text-[#FFFFFF] text-xs font-semibold flex items-center gap-2 shadow-sm transition cursor-pointer"
          >
            <span>{voiceOn ? "Voice On" : "Muted"}</span>
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center ${
                voiceOn ? "bg-[#FF6A2B]" : "bg-neutral-600"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
            </span>
          </button>
        </div>
      </header>
      <button className="device" disabled={!!progress||loading} onClick={enable}>{progress||(local?'Device AI on · May make mistakes · Turn off':'Enable free Device AI ↓')}</button>

      {/* SLIDE-OVER STUDIO DRAWER (SESSIONS, TOPIC, STUDY TOOLS, MASTERY) */}
      {drawerTab && (
        <div className="fixed inset-0 z-40 flex">
          <div
            onClick={() => setDrawerTab(null)}
            className="fixed inset-0 bg-[#141414]/40 backdrop-blur-xs"
            aria-hidden="true"
          />
          <aside className="relative w-80 max-w-[88vw] h-full bg-[#FFFFFF] border-r-2 border-[#141414] p-5 flex flex-col justify-between z-10 shadow-2xl animate-msg-in">
            <div className="space-y-5 overflow-y-auto flex-1 pr-1">
              <div className="flex items-center justify-between border-b border-[#141414]/15 pb-3">
                <span className="font-poster text-xl tracking-wide text-[#FF6A2B]">
                  {drawerTab === "sessions" ? "LEARNING SESSIONS" : "STUDY STUDIO TOOLS"}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerTab(null)}
                  className="w-7 h-7 rounded-full bg-[#141414] text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Active Subject / Topic */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#141414]/60 mb-1.5">
                  Active Subject / Topic
                </label>
                <input
                  value={activeSession.topic}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateActiveSession((s) => ({
                      ...s,
                      topic: val,
                      title: val.trim() ? val : s.title,
                    }));
                  }}
                  placeholder="Enter any topic..."
                  className="w-full rounded-xl bg-white border-2 border-[#141414] px-3 py-2 text-xs font-semibold text-[#141414] focus:outline-none focus:border-[#FF6A2B]"
                />
              </div>

              {/* Upload & Syllabus Grounding */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#141414]/60">
                    Syllabus & Notes Grounding
                  </span>
                  {notes && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotes("");
                        setNotesFileName("");
                      }}
                      className="text-[11px] font-bold text-[#FF6A2B] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full mb-2 py-2 px-3 rounded-xl bg-[#141414] hover:bg-[#FF6A2B] text-[#FFFFFF] text-xs font-semibold transition cursor-pointer"
                >
                  + Upload Notes File (.txt, .md, code)
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.csv,.json,.js,.py,.c,.java"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Paste syllabus notes or lecture text here—Avatar will ground all answers and quizzes in it..."
                  className="w-full rounded-xl bg-white border-2 border-[#141414]/20 focus:border-[#141414] px-3 py-2 text-xs text-[#141414] focus:outline-none"
                />
                {notesFileName && (
                  <div className="text-[11px] font-semibold text-emerald-700 mt-1">
                    Loaded: {notesFileName}
                  </div>
                )}
              </div>

              {/* Recent Conversations */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#141414]/60">
                    Recent Conversations
                  </span>
                  <button
                    type="button"
                    onClick={() => handleNewChat()}
                    className="text-xs font-bold text-[#FF6A2B] hover:underline cursor-pointer"
                  >
                    + New Session
                  </button>
                </div>

                <div className="space-y-1.5">
                  {sessions.map((s) => {
                    const isCurrent = s.id === activeSession.id;
                    const isEditing = renamingId === s.id;
                    return (
                      <div
                        key={s.id}
                        onClick={() => {
                          if (!isEditing) {
                            stopAudio();
                            endVoiceCall();
                            setActiveId(s.id);
                            setDrawerTab(null);
                          }
                        }}
                        className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer transition ${
                          isCurrent
                            ? "bg-[#FF6A2B] text-white font-semibold"
                            : "bg-white hover:bg-[#EEF2F7] text-[#141414] border border-[#141414]/15"
                        }`}
                      >
                        <div className="truncate pr-2 flex-1">
                          {isEditing ? (
                            <input
                              autoFocus
                              value={renameDraft}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => setRenameDraft(e.target.value)}
                              onBlur={() => commitRenameSession(s.id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") commitRenameSession(s.id);
                                if (e.key === "Escape") setRenamingId(null);
                              }}
                              className="w-full bg-white text-[#141414] px-2 py-0.5 rounded text-xs focus:outline-none"
                            />
                          ) : (
                            <>
                              <div className="truncate">{s.title}</div>
                              <div className={`text-[10px] ${isCurrent ? "text-orange-100" : "text-[#141414]/55"}`}>
                                {s.messages.length} turns · {s.updatedAt}
                              </div>
                            </>
                          )}
                        </div>

                        {!isEditing && (
                          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={(e) => startRenameSession(e, s)}
                              title="Rename"
                              className="px-1.5 py-0.5 rounded hover:bg-black/15 text-[11px]"
                            >
                              ✎
                            </button>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteSession(e, s.id)}
                              title="Delete"
                              className="px-1.5 py-0.5 rounded hover:bg-black/15 text-[11px]"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Concept Mastery Footer */}
            <div className="pt-4 border-t border-[#141414]/15 space-y-2.5">
              <div className="flex justify-between text-xs font-bold">
                <span>Your messages</span>
                <span>{activeSession.messages.filter((m) => m.role === "user").length}</span>
              </div>

              {activeSession.messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportSummary}
                  className="w-full py-2 px-3 rounded-xl bg-white hover:bg-[#141414] text-[#141414] hover:text-white border-2 border-[#141414] text-xs font-bold transition cursor-pointer"
                >
                  Export Revision Notes (.md)
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* BROWSER VOICE SESSION BANNER */}
      {callStatus !== "idle" && (
        <div className="px-4 sm:px-8 z-20 relative">
          <div className="max-w-4xl mx-auto rounded-full bg-[#141414] text-[#FFFFFF] px-4 py-2 shadow-lg flex flex-wrap items-center justify-between gap-3 animate-msg-in">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-end gap-0.5 h-3.5">
                <span className="w-0.5 bg-[#FF6A2B] eq-bar-1" />
                <span className="w-0.5 bg-[#FF7A45] eq-bar-2" />
                <span className="w-0.5 bg-[#FF6A2B] eq-bar-3" />
              </span>
              <span className="text-xs font-semibold">
                {callStatus === "connecting"
                  ? "Starting microphone..."
                  : `Listening in ${selectedLangObj.label}. Speak when ready.`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={endVoiceCall}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF6A2B] hover:bg-[#C83E06] text-white transition cursor-pointer"
              >
                End Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN SCROLLABLE CANVAS */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 z-10 relative">
        <div className="max-w-4xl mx-auto">
          {activeSession.messages.length === 0 ? (
            /* BOLD RETRO-EDITORIAL HERO SECTION */
            <div className="pt-4 sm:pt-9 pb-5 flex flex-col items-center text-center animate-msg-in">
              <div className="w-full max-w-3xl rounded-[28px] border border-[#CBD5E1] bg-[#F8FAFC] px-5 py-5 sm:px-8 sm:py-7 grid sm:grid-cols-[1.25fr_1fr] items-center text-left gap-2 sm:gap-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#475569]">Your study space</p>
                  <h1 className="font-grotesk text-3xl sm:text-5xl font-bold leading-[1.05] tracking-tight mt-2">Understand it.<br />Explain it back.</h1>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#51423C]">Try a lesson or enable Device AI to ask about other topics.</p>
                  <p className="mt-3 text-xs font-semibold text-[#475569]">{local ? "Device AI" : status.aiConfigured ? "AI tutor available" : "School Q&A · built-in English answers"}</p>
                </div>
                <div className="hidden sm:block"><EditorialPlacardIllustration /></div>
              </div>
              <h2 className="w-full max-w-3xl mt-4 text-left font-grotesk text-base font-bold">Try a topic</h2>

              {/* Compact 2x2 Interactive Starter Cards */}
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-3xl text-left">
                {STARTER_CARDS.map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => sendMessage(card.prompt, card.topic, card.mode)}
                    className="group text-left p-3.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#141414] border border-[#CBD5E1] hover:-translate-y-0.5 transition-[background-color,transform,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[#475569] flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF6A2B] group-hover:text-[#FF7A45]">
                        {card.domain} · {card.mode}
                      </div>
                      <div className="font-grotesk text-sm font-bold text-[#141414] group-hover:text-[#FFFFFF] truncate">
                        {card.title}
                      </div>
                      <div className="text-xs text-[#141414]/65 group-hover:text-[#FFFFFF]/75 truncate">
                        {card.subtitle}
                      </div>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#FF6A2B] text-white flex items-center justify-center text-xs font-bold shrink-0 group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* ACTIVE CONVERSATION STREAM */
            <div className="py-4 space-y-4 max-w-3xl mx-auto">
              {/* Active Topic + Mode Strip */}
              <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#141414] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  <span className="px-2 py-0.5 rounded-full bg-[#FF6A2B] text-white text-[10px] uppercase">
                    {selectedModeObj.tag}
                  </span>
                  <span className="truncate max-w-[240px] sm:max-w-md">{activeSession.topic}</span>
                </div>

                {mode === "teach-back" && (
                  <div className="flex flex-wrap items-center gap-1">
                    {(activeSession.rubric || DEFAULT_RUBRIC).map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() =>
                          updateActiveSession((s) => ({
                            ...s,
                            rubric: (s.rubric || DEFAULT_RUBRIC).map((item) =>
                              item.id === r.id ? { ...item, checked: !item.checked } : item
                            ),
                          }))
                        }
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition cursor-pointer ${
                          r.checked
                            ? "bg-[#141414] border-[#141414] text-white"
                            : "bg-white border-[#141414]/25 text-[#141414]/70"
                        }`}
                      >
                        {r.checked ? "✓ " : "○ "}
                        {r.label}
                      </button>
                    ))}
                  </div>
                )}

                {mode === "quiz" && (
                  <span className="font-mono text-[11px] font-bold bg-[#141414] text-white px-2.5 py-0.5 rounded-full">
                    {activeSession.verifiedQuizScore?.total > 0 ? `Demo score ${activeSession.verifiedQuizScore.correct}/${activeSession.verifiedQuizScore.total}` : "Practice quiz"}
                  </span>
                )}
              </div>

              {activeSession.messages.map((m, i) => {
                const isUser = m.role === "user";
                const isPlaying = speakingIdx === i;
                const { options, cleanText } = !isUser
                  ? extractMcqOptions(m.content)
                  : { options: [], cleanText: m.content };
                const chosenKey = selectedMcqByMsg[`${activeSession.id}_${i}`];

                return (
                  <div
                    key={i}
                    className={`flex gap-3 animate-msg-in ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3.5 ${
                        isUser
                          ? "bg-[#141414] text-[#FFFFFF] rounded-br-xs whitespace-pre-wrap text-sm"
                          : "bg-[#FFFFFF] text-[#141414] border-2 border-[#141414] rounded-bl-xs shadow-xs"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isUser ? "text-[#FF7A45]" : "text-[#FF6A2B]"
                          }`}
                        >
                          {isUser
                            ? m.viaVoice
                              ? "Student · Voice"
                              : "Student"
                            : `Avatar · ${selectedModeObj.label}`}
                        </span>

                        {!isUser && (
                          <button
                            type="button"
                            onClick={() => (isPlaying ? stopAudio() : speakReply(m.content, i))}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141414] hover:text-[#FF6A2B] transition cursor-pointer"
                          >
                            {isPlaying ? (
                              <>
                                <span className="inline-flex items-end gap-0.5 h-3">
                                  <span className="w-0.5 bg-[#FF6A2B] eq-bar-1" />
                                  <span className="w-0.5 bg-[#FF6A2B] eq-bar-2" />
                                  <span className="w-0.5 bg-[#FF6A2B] eq-bar-3" />
                                </span>
                                <span>Stop</span>
                              </>
                            ) : (
                              <span>Listen</span>
                            )}
                          </button>
                        )}
                      </div>

                      {isUser ? m.content : <RichMessageBody text={cleanText} />}

                      {!isUser && options.length > 0 && (
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {options.map((opt) => {
                            const isPicked = chosenKey === opt.key;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                disabled={Boolean(chosenKey) || loading}
                                onClick={() => {
                                  setSelectedMcqByMsg((prev) => ({
                                    ...prev,
                                    [`${activeSession.id}_${i}`]: opt.key,
                                  }));
                                  sendMessage(`Option ${opt.key}: ${opt.label}`, null, "quiz", true);
                                }}
                                className={`text-left p-2.5 rounded-xl border-2 text-xs font-semibold transition cursor-pointer ${
                                  isPicked
                                    ? "bg-[#FF6A2B] border-[#141414] text-white"
                                    : "bg-white hover:bg-[#EEF2F7] border-[#141414]/25 hover:border-[#141414] text-[#141414] disabled:opacity-55"
                                }`}
                              >
                                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#141414] text-white font-bold text-[11px] mr-2">
                                  {opt.key}
                                </span>
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {!isUser && (
                        <div className="mt-3 pt-2 border-t border-[#141414]/10 flex items-center gap-3 text-[11px] font-semibold text-[#141414]/65">
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(m.content);
                              setCopiedMsgIdx(i);
                              setTimeout(() => setCopiedMsgIdx(null), 1500);
                            }}
                            className="hover:text-[#141414] transition cursor-pointer"
                          >
                            {copiedMsgIdx === i ? "Copied!" : "Copy"}
                          </button>
                          <span>·</span>
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => sendMessage("Explain that much more simply with an everyday analogy.")}
                            className="hover:text-[#FF6A2B] transition cursor-pointer"
                          >
                            Explain Simpler
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="text-xs font-bold text-[#141414] bg-[#FFFFFF] border-2 border-[#141414] rounded-2xl px-4 py-2.5 w-fit animate-msg-in">
                  Avatar is preparing a reply...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* CURVED BURNT-ORANGE BOTTOM TICKER BAND + FLOATING COMMAND COMPOSER */}
      <div className="shrink-0 relative z-20 pt-2">
        {/* Floating Composer Dock */}
        <div className="avatar-dock px-3.5 sm:px-8 pb-3.5 pt-2">
          <div className="max-w-3xl mx-auto">
            {error && (
              <div className="mb-2 px-4 py-2 rounded-full bg-[#141414] text-[#FFFFFF] text-xs font-medium flex items-center justify-between gap-3">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError("")}
                  className="text-[#FF7A45] font-bold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputText);
              }}
              className="rounded-3xl sm:rounded-full bg-[#FFFFFF] border border-[#CBBAB1] shadow-sm p-1.5 flex flex-wrap sm:flex-nowrap items-center gap-1.5 relative"
            >
              {/* Upload Attachment '+' */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload study notes"
                title="Upload notes or study file"
                className="w-9 h-9 rounded-full bg-white hover:bg-[#141414] text-[#141414] hover:text-white border border-[#141414]/20 flex items-center justify-center text-lg font-bold shrink-0 transition cursor-pointer"
              >
                +
              </button>

              {/* Mode Dropdown */}
              <div className="relative shrink-0" ref={modeDropdownRef}>
                <button
                  type="button"
                  onClick={() => setModeMenuOpen((o) => !o)}
                  className="h-9 px-3 rounded-full text-xs font-bold bg-white hover:bg-[#EEF2F7] text-[#141414] border border-[#141414]/20 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <span className={`w-2 h-2 rounded-full ${selectedModeObj.dotColor}`} />
                  <span>{selectedModeObj.label}</span>
                  <span className="text-[10px] opacity-60">▾</span>
                </button>

                {modeMenuOpen && (
                  <div className="absolute bottom-11 left-0 w-64 rounded-2xl bg-[#FFFFFF] border-2 border-[#141414] shadow-xl p-1.5 z-50 animate-msg-in">
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#141414]/50">
                      Tutor Mode
                    </div>
                    {MODES.map((m) => {
                      const selected = m.id === mode;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setSessionMode(m.id);
                            setModeMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl transition cursor-pointer ${
                            selected
                              ? "bg-[#141414] text-[#FFFFFF]"
                              : "text-[#141414] hover:bg-[#EEF2F7]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>{m.label}</span>
                            {selected && <span className="text-[#FF7A45]">✓</span>}
                          </div>
                          <div className={`text-[11px] mt-0.5 ${selected ? "text-white/75" : "text-[#141414]/60"}`}>
                            {m.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Prompt Input */}
              <input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                aria-label="Your question"
                placeholder="Ask your question…"
                className="avatar-question flex-1 min-w-[160px] bg-transparent px-2.5 py-1.5 text-sm font-medium text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
              />

              {/* Live Voice Call Button + Send Button */}
              <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
                {callStatus === "idle" ? (
                  <button
                    type="button"
                    onClick={startVoiceCall}
                    disabled={loading}
                    className="h-9 px-3.5 rounded-full text-xs font-bold bg-[#141414] hover:bg-[#2A2A2A] text-[#FFFFFF] flex items-center gap-2 shrink-0 transition cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FF6A2B]" />
                    <span>Start Voice</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={endVoiceCall}
                    className="h-9 px-3.5 rounded-full text-xs font-bold bg-[#FF6A2B] text-white flex items-center gap-1.5 shrink-0 animate-pulse cursor-pointer"
                  >
                    <span>{callStatus === "connecting" ? "Connecting..." : "End Call"}</span>
                  </button>
                )}

                <button
                  type="submit"
                  disabled={loading || !inputText.trim()}
                  title="Send message"
                  className="w-9 h-9 rounded-full bg-[#FF6A2B] hover:bg-[#C83E06] disabled:bg-[#141414]/20 text-white flex items-center justify-center text-sm font-bold shrink-0 transition cursor-pointer"
                >
                  →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
