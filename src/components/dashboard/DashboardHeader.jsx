import React from "react";

export default function DashboardHeader({
  logoText,
  user,
  onLogout,
  onMenuClick,
}) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      {/* subtle header glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 left-1/2 h-24 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-2xl" />
        <div className="absolute -top-12 right-10 h-24 w-72 rounded-full bg-indigo-500/10 blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      {/* ✅ FULL WIDTH CONTAINER */}
      <div className="relative w-full px-3 py-3 sm:px-5 lg:px-8">
        <div className="mx-auto w-full max-w-[1600px]">
          {/* ✅ Row 1 */}
          <div className="flex items-center justify-between gap-3">
            {/* Left */}
            <div className="flex min-w-0 items-center gap-3">
              {/* Hamburger (mobile only) */}
              <button
                onClick={onMenuClick}
                className="md:hidden grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10 active:scale-[0.98]"
                aria-label="Open menu"
              >
                <span className="text-lg leading-none">☰</span>
              </button>

              {/* Brand */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-500 shadow-lg shadow-cyan-500/10 sm:h-11 sm:w-11">
                  <span className="text-[12px] font-extrabold tracking-wide sm:text-[13px]">
                    S.P
                  </span>
                  <div className="pointer-events-none absolute -bottom-6 -right-6 h-16 w-16 rounded-full bg-white/20 blur-xl" />
                </div>

                <div className="min-w-0 leading-tight">
                  <div className="truncate text-sm font-semibold text-white">
                    {logoText || "StudentPortal"}
                  </div>
                  <div className="truncate text-[11px] text-slate-300">
                    Student Dashboard
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* User pill (only md+) */}
              <div className="hidden md:flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-black/30">
                  <span className="text-base">👤</span>
                </div>
                <div className="leading-tight">
                  <div className="max-w-[200px] truncate text-xs font-semibold text-white">
                    {user?.name || "Student"}
                  </div>
                  <div className="max-w-[200px] truncate text-[11px] text-slate-300">
                    {user?.email || "student@gmail.com"}
                  </div>
                </div>
              </div>

              {/* Avatar for mobile/tablet */}
              <div className="md:hidden grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 sm:h-11 sm:w-11">
                <span className="text-lg">👤</span>
              </div>

              {/* Logout (text on sm+, icon on xs) */}
              <button
                onClick={onLogout}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 active:scale-[0.99] sm:px-4 sm:py-2.5"
                aria-label="Logout"
              >
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">⎋</span>
              </button>
            </div>
          </div>

          {/* ✅ Row 2: user info on small screens (clean & structured) */}
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 md:hidden">
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white">
                {user?.name || "Student"}
              </div>
              <div className="truncate text-[11px] text-slate-300">
                {user?.email || "student@gmail.com"}
              </div>
            </div>

            <div className="shrink-0 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
              Online
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}