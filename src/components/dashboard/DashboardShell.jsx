import React, { useEffect, useState } from "react";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";

export default function DashboardShell({
  logoText,
  user,
  tabs,
  activeTab,
  onTabChange,
  onLogout,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lock body scroll when sidebar drawer open (mobile)
  useEffect(() => {
    if (sidebarOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [sidebarOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-8 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      <div className="relative w-full">
        <DashboardHeader
          logoText={logoText}
          user={user}
          onLogout={onLogout}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* ✅ MOBILE DRAWER OVERLAY */}
        <div
          className={[
            "fixed inset-0 z-[60] md:hidden",
            sidebarOpen ? "pointer-events-auto" : "pointer-events-none",
          ].join(" ")}
        >
          {/* Overlay */}
          <div
            onClick={closeSidebar}
            className={[
              "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
              sidebarOpen ? "opacity-100" : "opacity-0",
            ].join(" ")}
          />

          {/* Drawer */}
          <div
            className={[
              "absolute left-0 top-0 h-full w-[86%] max-w-[320px] p-4 transition-transform duration-300",
              sidebarOpen ? "translate-x-0" : "-translate-x-full",
            ].join(" ")}
          >
            <DashboardSidebar
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={(key) => {
                onTabChange(key);
                closeSidebar();
              }}
              isMobile
              onClose={closeSidebar}
            />
          </div>
        </div>

        {/* ✅ FULL-WIDTH DESKTOP LAYOUT */}
        <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
          {/* max-w is bigger now, and content is fluid */}
          <div className="mx-auto grid w-full max-w-[1600px] gap-4 md:grid-cols-[290px_1fr]">
            {/* Sidebar on md+ */}
            <div className="hidden md:block">
              <DashboardSidebar
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={onTabChange}
              />
            </div>

            {/* ✅ MAIN CONTENT FULL WIDTH + BETTER SPACING */}
            <main className="min-h-[calc(100vh-120px)] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl">
              {/* Inner padding wrapper (keeps tabs content consistent) */}
              <div className="w-full p-4 sm:p-5 md:p-6">
                {children}
              </div>

              {/* subtle bottom gradient line */}
              <div className="pointer-events-none h-1 w-full bg-gradient-to-r from-cyan-500/30 via-indigo-500/30 to-fuchsia-500/20" />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}