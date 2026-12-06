import React from "react";
import AvatarMascot from "./AvatarMascot";
import ConceptMastery from "./ConceptMastery";

export default function Sidebar({
  sidebarOpen,
  mobileOpen,
  onCloseMobile,
  activeSession,
  sessions,
  notes,
  notesDrawerOpen,
  renamingId,
  renameDraft,
  setRenameDraft,
  onNewChat,
  onUpdateTopic,
  onUploadClick,
  onToggleNotesDrawer,
  onSelectSession,
  onStartRename,
  onCommitRename,
  onCancelRename,
  onDeleteSession,
  onExportSummary,
  fileInputRef,
  onFileUpload,
  isVoiceActive,
}) {
  const sidebarBody = (
    <div className="h-full flex flex-col justify-between bg-gradient-to-b from-[#071A45] via-[#0B2257] to-[#071A45] text-white select-none">
      <div className="p-4 flex flex-col gap-5 overflow-y-auto flex-1">
        {/* Brand Header */}
        <div className="flex items-center justify-between pt-0.5">
          <button
            type="button"
            onClick={() => {
              onNewChat("Deadlocks & Prevention (OS)", "explain");
              onCloseMobile();
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <AvatarMascot size="md" active={isVoiceActive} />
            <div>
              <div className="font-display text-lg font-extrabold tracking-tight text-white leading-none">
                AVATAR
              </div>
              <div className="text-[11px] font-medium text-[#00C8F0] mt-0.5">
                AI Learning Assistant
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* New Learning Session Button */}
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#1769FF] to-[#00C8F0] hover:brightness-110 active:scale-[0.99] text-white font-semibold text-sm shadow-lg shadow-[#1769FF]/30 flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span className="text-lg leading-none font-bold">+</span>
          <span>New Learning Session</span>
        </button>

        {/* Active Subject / Topic */}
        <div>
          <label
            htmlFor="active-subject-input"
            className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/75 mb-1.5"
          >
            Active Subject / Topic
          </label>
          <div className="rounded-xl bg-white/10 border border-[#00C8F0]/35 focus-within:border-[#00C8F0] focus-within:bg-white/15 px-3 py-2 transition">
            <input
              id="active-subject-input"
              value={activeSession.topic}
              onChange={(e) => onUpdateTopic(e.target.value)}
              placeholder="Enter subject or topic..."
              className="w-full bg-transparent text-xs font-medium text-white placeholder:text-blue-200/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Study Tools */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/75">
              Study Tools
            </span>
            {notes && (
              <button
                type="button"
                onClick={onToggleNotesDrawer}
                title="View or edit grounded study notes"
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#18C78E]/20 text-[#18C78E] border border-[#18C78E]/40 hover:bg-[#18C78E]/30 transition cursor-pointer"
              >
                Grounded {notesDrawerOpen ? "▲" : "▼"}
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onUploadClick}
              className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#00C8F0]/40 text-xs font-medium text-blue-50 transition cursor-pointer"
            >
              <svg className="w-4 h-4 text-[#00C8F0] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v6h6M12 18v-6M9 15l3-3 3 3" />
              </svg>
              <span>Upload Notes</span>
            </button>
            <button
              type="button"
              onClick={onToggleNotesDrawer}
              className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 hover:border-[#00C8F0]/40 text-xs font-medium text-blue-50 transition cursor-pointer"
            >
              <svg className="w-4 h-4 text-[#00C8F0] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Paste Syllabus</span>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.md,.csv,.json,.js,.py,.c,.java"
            onChange={onFileUpload}
            className="hidden"
          />
        </div>

        {/* Recent Conversations */}
        <div className="flex-1 min-h-[120px]">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200/75 mb-2">
            Recent Conversations
          </span>
          <div className="space-y-1.5">
            {sessions.map((s) => {
              const isCurrent = s.id === activeSession.id;
              const isEditing = renamingId === s.id;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    if (!isEditing) {
                      onSelectSession(s.id);
                      onCloseMobile();
                    }
                  }}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                    isCurrent
                      ? "bg-[#1769FF]/30 border border-[#00C8F0]/50 text-white font-semibold shadow-xs"
                      : "bg-white/[0.03] hover:bg-white/10 border border-transparent text-blue-100/85 hover:text-white"
                  }`}
                >
                  <div className="truncate pr-1.5 flex-1">
                    {isEditing ? (
                      <input
                        autoFocus
                        value={renameDraft}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setRenameDraft(e.target.value)}
                        onBlur={() => onCommitRename(s.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") onCommitRename(s.id);
                          if (e.key === "Escape") onCancelRename();
                        }}
                        className="w-full bg-[#071A45] text-white px-2 py-0.5 rounded-lg border border-[#00C8F0] text-xs focus:outline-none"
                      />
                    ) : (
                      <>
                        <div className="truncate">{s.title}</div>
                        <div className="text-[10px] tabular-nums text-blue-200/65 mt-0.5">
                          {s.messages.length} turns · {s.updatedAt}
                        </div>
                      </>
                    )}
                  </div>

                  {!isEditing && (
                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition">
                      <button
                        type="button"
                        onClick={(e) => onStartRename(e, s)}
                        title="Rename conversation"
                        className="p-1 rounded-lg hover:bg-white/15 text-blue-200 hover:text-white"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6.232-6.232a2.5 2.5 0 113.536 3.536L12.536 14.536H9V11z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => onDeleteSession(e, s.id)}
                        title="Delete conversation"
                        className="p-1 rounded-lg hover:bg-rose-500/30 text-blue-200 hover:text-rose-200"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Concept Mastery Indicator */}
      <ConceptMastery
        mastery={activeSession.mastery}
        hasMessages={activeSession.messages.length > 0}
        onExportSummary={onExportSummary}
      />
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-[#0B2257] transition-all duration-300 ease-out overflow-hidden ${
          sidebarOpen ? "w-72" : "w-0 border-r-0"
        }`}
      >
        <div className="w-72 h-full">{sidebarBody}</div>
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#071A45]/60 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[84vw] h-full shadow-2xl z-10">
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
}