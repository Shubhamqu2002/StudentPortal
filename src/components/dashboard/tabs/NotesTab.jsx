import React, { useMemo, useState } from "react";

export default function NotesTab() {
  const [query, setQuery] = useState("");

  const notes = useMemo(
    () => [
      {
        id: 1,
        uploadedAt: "03 Mar 2026 • 10:15 AM",
        description: "Kinematics - Motion in 1D (Graphs + Important formulas)",
        tag: "Unit-1",
        subject: "Physics",
        type: "PDF",
        size: "1.8 MB",
        pages: 22,
      },
      {
        id: 2,
        uploadedAt: "02 Mar 2026 • 06:40 PM",
        description: "Newton’s Laws - Free body diagrams + friction practice set",
        tag: "Unit-2",
        subject: "Physics",
        type: "PDF",
        size: "2.4 MB",
        pages: 18,
      },
      {
        id: 3,
        uploadedAt: "28 Feb 2026 • 09:05 PM",
        description: "Work, Power & Energy - Numerical shortcuts + concept notes",
        tag: "Unit-3",
        subject: "Physics",
        type: "PDF",
        size: "1.2 MB",
        pages: 15,
      },
      {
        id: 4,
        uploadedAt: "25 Feb 2026 • 01:20 PM",
        description: "Circular Motion - Banked roads, vertical circle summary",
        tag: "Unit-4",
        subject: "Physics",
        type: "PDF",
        size: "1.6 MB",
        pages: 16,
      },
      {
        id: 5,
        uploadedAt: "20 Feb 2026 • 08:10 AM",
        description: "Gravitation - Kepler laws, satellites, escape velocity",
        tag: "Unit-5",
        subject: "Physics",
        type: "PDF",
        size: "2.1 MB",
        pages: 20,
      },
      {
        id: 6,
        uploadedAt: "18 Feb 2026 • 07:55 PM",
        description: "Oscillations - SHM derivations + time period comparisons",
        tag: "Unit-6",
        subject: "Physics",
        type: "PDF",
        size: "1.4 MB",
        pages: 14,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) =>
      [n.description, n.tag, n.uploadedAt, n.subject]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [notes, query]);

  const handleView = (row) => {
    alert(`View clicked for: ${row.description}`);
  };

  const TagPill = ({ tag }) => (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold text-slate-200">
      {tag}
    </span>
  );

  const MetaPill = ({ children }) => (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
      {children}
    </span>
  );

  return (
    <section className="space-y-6">
      {/* Header / Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-transparent p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
        <div className="pointer-events-none absolute -top-24 right-0 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-52 w-52 rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Physics Notes
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              View-only PDFs uploaded by your teacher (dummy data)
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Total: <span className="text-slate-100 font-semibold">{notes.length}</span> files
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                🔎
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes by topic, unit, date..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-500/40 focus:bg-white/10"
              />
            </div>

            <div className="text-xs text-slate-400">
              Showing{" "}
              <span className="text-slate-200 font-semibold">
                {filtered.length}
              </span>{" "}
              notes
            </div>
          </div>
        </div>
      </div>

      {/* Responsive: Mobile Cards + Desktop Table */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl">
        {/* Top bar */}
        <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="text-sm font-semibold text-white">Notes Library</div>
            <div className="text-xs text-slate-300">
              Date, topic details and quick actions
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MetaPill>Format: PDF</MetaPill>
            <MetaPill>Access: View-only</MetaPill>
          </div>
        </div>

        {/* MOBILE VIEW */}
        <div className="block md:hidden">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-300">
              No notes found for{" "}
              <span className="text-slate-100 font-semibold">"{query}"</span>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filtered.map((row) => (
                <div key={row.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white">
                        {row.description}
                      </div>

                      <div className="mt-1 text-xs text-slate-300">
                        {row.uploadedAt}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <TagPill tag={row.tag} />
                        <MetaPill>{row.type}</MetaPill>
                        <MetaPill>{row.size}</MetaPill>
                        <MetaPill>{row.pages} pages</MetaPill>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => handleView(row)}
                      className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 active:scale-[0.99]"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DESKTOP/TABLET VIEW */}
        <div className="hidden md:block">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[980px] w-full">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Uploaded
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Description
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Details
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {filtered.map((row) => (
                  <tr key={row.id} className="transition hover:bg-white/[0.04]">
                    {/* Uploaded */}
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-white">
                        {row.uploadedAt}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {row.subject} • <span className="text-slate-300">{row.tag}</span>
                      </div>
                    </td>

                    {/* Description */}
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-100">
                        {row.description}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Teacher notes • Concept + practice included
                      </div>
                    </td>

                    {/* Details */}
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        <TagPill tag={row.tag} />
                        <MetaPill>{row.type}</MetaPill>
                        <MetaPill>{row.size}</MetaPill>
                        <MetaPill>{row.pages} pages</MetaPill>
                      </div>
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleView(row)}
                          className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 active:scale-[0.99]"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-300">
                      No notes found for{" "}
                      <span className="text-slate-100 font-semibold">"{query}"</span>
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          <div className="border-t border-white/10 px-6 py-3 text-xs text-slate-400">
            Tip: On smaller screens, swipe horizontally to view full table.
          </div>
        </div>
      </div>
    </section>
  );
}