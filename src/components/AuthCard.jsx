import React from "react";

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {title}
        </h1>
        <p className="text-sm text-slate-300">{subtitle}</p>
      </div>

      <div className="mt-6">{children}</div>

      {footer ? <div className="mt-6">{footer}</div> : null}
    </div>
  );
}