import React from "react";

export default function DashboardSidebar({
  tabs,
  activeTab,
  onTabChange,
  isMobile = false,
  onClose,
}) {
  return (
    <aside className="h-full rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Menu</div>
          <div className="text-xs text-slate-300">Quick access</div>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-white/10 bg-black/20 px-2 py-1 text-xs text-slate-300">
            {tabs.length} tabs
          </div>

          {/* ✅ Close button only on mobile drawer */}
          {isMobile ? (
            <button
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
              aria-label="Close menu"
            >
              ✕
            </button>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        {tabs.map((t) => {
          const active = activeTab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => onTabChange(t.key)}
              className={[
                "group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition",
                active
                  ? "border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 text-white"
                  : "border border-white/10 bg-black/10 text-slate-200 hover:bg-white/10",
              ].join(" ")}
            >
              <div className="flex items-center gap-3">
                <div
                  className={[
                    "grid h-10 w-10 place-items-center rounded-2xl border transition",
                    active
                      ? "border-cyan-400/30 bg-cyan-500/10"
                      : "border-white/10 bg-white/5 group-hover:bg-white/10",
                  ].join(" ")}
                >
                  <span className="text-lg">{t.icon}</span>
                </div>

                <div className="leading-tight">
                  <div className="text-sm font-semibold">{t.label}</div>
                  <div className="text-xs text-slate-400">
                    Manage {t.label.toLowerCase()}
                  </div>
                </div>
              </div>

              <span
                className={[
                  "text-xs transition",
                  active ? "text-cyan-200" : "text-slate-400",
                ].join(" ")}
              >
                →
              </span>
            </button>
          );
        })}
      </div>

    </aside>
  );
}