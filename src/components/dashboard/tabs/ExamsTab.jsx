import React, { useMemo, useState } from "react";

export default function ExamsTab() {
  const [exams] = useState([
    {
      id: 1,
      date: "04 Mar 2026",
      time: "10:30 AM",
      topic: "Number System",
      obtained: 22,
      total: 30,
      status: "COMPLETED",
    },
    {
      id: 2,
      date: "02 Mar 2026",
      time: "06:15 PM",
      topic: "LCM & HCF",
      obtained: 18,
      total: 30,
      status: "COMPLETED",
    },
    {
      id: 3,
      date: "28 Feb 2026",
      time: "09:00 AM",
      topic: "Simplification",
      obtained: 0,
      total: 30,
      status: "SCHEDULED",
    },
    {
      id: 4,
      date: "25 Feb 2026",
      time: "04:45 PM",
      topic: "Algebra Basics",
      obtained: 14,
      total: 25,
      status: "COMPLETED",
    },
    {
      id: 5,
      date: "20 Feb 2026",
      time: "11:10 AM",
      topic: "Time & Work",
      obtained: 0,
      total: 20,
      status: "SCHEDULED",
    },
  ]);

  const avg = useMemo(() => {
    const completed = exams.filter((e) => e.status === "COMPLETED");
    if (!completed.length) return 0;
    const pct =
      completed.reduce((s, e) => s + (e.total ? (e.obtained / e.total) * 100 : 0), 0) /
      completed.length;
    return Math.round(pct);
  }, [exams]);

  const best = useMemo(() => {
    const completed = exams.filter((e) => e.status === "COMPLETED");
    if (!completed.length) return null;
    return completed
      .map((e) => ({ ...e, pct: e.total ? (e.obtained / e.total) * 100 : 0 }))
      .sort((a, b) => b.pct - a.pct)[0];
  }, [exams]);

  const Badge = ({ status }) => {
    const isDone = status === "COMPLETED";
    return (
      <span
        className={[
          "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
          isDone
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
            : "border-sky-500/20 bg-sky-500/10 text-sky-200",
        ].join(" ")}
      >
        <span
          className={[
            "h-2 w-2 rounded-full",
            isDone ? "bg-emerald-400" : "bg-sky-400",
          ].join(" ")}
        />
        {isDone ? "Completed" : "Scheduled"}
      </span>
    );
  };

  const ProgressPill = ({ obtained, total }) => {
    const pct = total ? Math.round((obtained / total) * 100) : 0;
    return (
      <div className="w-full max-w-[220px]">
        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <span className="font-semibold text-slate-200">
            {obtained}/{total}
          </span>
          <span className="tabular-nums">{pct}%</span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-black/25">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  };

  const onViewAnswerKey = (row) => {
    // dummy action - you can route, open modal, etc.
    alert(`Answer Key: ${row.topic} (${row.date} • ${row.time})`);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-transparent p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
        <div className="pointer-events-none absolute -top-24 right-0 h-52 w-52 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">Exams</h2>
          <p className="mt-1 text-sm text-slate-300">
            Mock tests, schedules and results (dummy data)
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="text-sm text-slate-300">Average Score</div>
          <div className="mt-2 text-2xl font-semibold text-white tabular-nums">
            {avg}%
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Based on completed exams
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="text-sm text-slate-300">Best Performance</div>
          <div className="mt-2 text-lg font-semibold text-white">
            {best ? best.topic : "—"}
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {best ? (
              <>
                {best.obtained}/{best.total} •{" "}
                {Math.round((best.obtained / best.total) * 100)}%
              </>
            ) : (
              "No completed exams"
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="text-sm text-slate-300">Upcoming Exam</div>
          <div className="mt-2 text-lg font-semibold text-white">
            {exams.find((e) => e.status === "SCHEDULED")?.topic ?? "—"}
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {exams.find((e) => e.status === "SCHEDULED")
              ? `${exams.find((e) => e.status === "SCHEDULED").date} • ${
                  exams.find((e) => e.status === "SCHEDULED").time
                }`
              : "No schedules"}
          </div>
        </div>
      </div>

      {/* Table (Cards on Mobile, Table on md+) */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="text-sm font-semibold text-white">Exam Records</div>
            <div className="text-xs text-slate-300">
              Date, topic, marks and answer keys
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
            Total: <span className="text-slate-100 font-semibold">{exams.length}</span>
          </div>
        </div>

        {/* Mobile view */}
        <div className="block md:hidden">
          <div className="divide-y divide-white/10">
            {exams.map((row) => (
              <div key={row.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      {row.topic}
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      {row.date} • {row.time}
                    </div>
                    <div className="mt-2">
                      <ProgressPill obtained={row.obtained} total={row.total} />
                    </div>
                  </div>

                  <div className="shrink-0 text-right space-y-2">
                    <Badge status={row.status} />
                    <button
                      onClick={() => onViewAnswerKey(row)}
                      disabled={row.status !== "COMPLETED"}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
                      title={
                        row.status !== "COMPLETED"
                          ? "Answer key available after exam completion"
                          : "View Answer Key"
                      }
                    >
                      Answer Key
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop/tablet view */}
        <div className="hidden md:block">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[900px] w-full">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Exam Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Exam Topic
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Obtained Marks
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Total Marks
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Score
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {exams.map((row) => {
                  const pct = row.total
                    ? Math.round((row.obtained / row.total) * 100)
                    : 0;

                  return (
                    <tr
                      key={row.id}
                      className="transition hover:bg-white/[0.04]"
                    >
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-white">
                          {row.date}
                        </div>
                        <div className="mt-1 text-xs text-slate-400">
                          {row.time}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-white">
                          {row.topic}
                        </div>
                        <div className="mt-1">
                          <Badge status={row.status} />
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-white tabular-nums">
                          {row.obtained}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-white tabular-nums">
                          {row.total}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        {row.status === "COMPLETED" ? (
                          <ProgressPill obtained={row.obtained} total={row.total} />
                        ) : (
                          <div className="text-xs text-slate-400">
                            Not available yet
                          </div>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end">
                          <button
                            onClick={() => onViewAnswerKey(row)}
                            disabled={row.status !== "COMPLETED"}
                            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:opacity-50"
                            title={
                              row.status !== "COMPLETED"
                                ? "Answer key available after exam completion"
                                : "View Answer Key"
                            }
                          >
                            View Answer Key
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border-t border-white/10 px-6 py-3 text-xs text-slate-400">
            Tip: On smaller screens, swipe horizontally to view the full table.
          </div>
        </div>
      </div>
    </section>
  );
}