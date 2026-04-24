import React from "react";

export default function LecturesTab() {
  const lectures = [
    {
      id: 1,
      title: "Physics Lecture 01 — Kinematics (Basics + Graphs)",
      dateTime: "03 Mar 2026 • 07:00 PM",
      duration: "42:18",
      channel: "StudentPortal Physics",
      videoId: "dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Physics Lecture 02 — Newton’s Laws (FBD + Friction)",
      dateTime: "04 Mar 2026 • 06:30 PM",
      duration: "55:02",
      channel: "StudentPortal Physics",
      videoId: "LXb3EKWsInQ",
    },
    {
      id: 3,
      title: "Physics Lecture 03 — Work, Power & Energy (Numericals)",
      dateTime: "05 Mar 2026 • 07:15 PM",
      duration: "48:40",
      channel: "StudentPortal Physics",
      videoId: "9bZkp7q19f0",
    },
    {
      id: 4,
      title: "Physics Lecture 04 — Circular Motion (Concept + Tricks)",
      dateTime: "06 Mar 2026 • 06:45 PM",
      duration: "50:26",
      channel: "StudentPortal Physics",
      videoId: "kJQP7kiw5Fk",
    },
    {
      id: 5,
      title: "Physics Lecture 05 — Gravitation (Kepler + Satellites)",
      dateTime: "07 Mar 2026 • 07:00 PM",
      duration: "44:11",
      channel: "StudentPortal Physics",
      videoId: "J---aiyznGQ",
    },
    {
      id: 6,
      title: "Physics Lecture 06 — Oscillations (SHM + Derivations)",
      dateTime: "08 Mar 2026 • 06:20 PM",
      duration: "53:09",
      channel: "StudentPortal Physics",
      videoId: "e-ORhEE9VVg",
    },
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Lectures</h2>
          <p className="mt-1 text-sm text-slate-300">
            Recorded YouTube lectures
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          Total: {lectures.length} videos
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lectures.map((v) => {
          const thumb = `https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`;
          const link = `https://www.youtube.com/watch?v=${v.videoId}`;

          return (
            <article
              key={v.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:bg-white/[0.07]"
            >
              {/* Thumbnail */}
              <div className="relative">
                <img
                  src={thumb}
                  alt={v.title}
                  className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />

                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 rounded-xl border border-white/10 bg-black/60 px-2 py-1 text-xs text-white">
                  {v.duration}
                </div>

                {/* Play icon */}
                <div className="absolute inset-0 grid place-items-center">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/40 text-xl text-white backdrop-blur transition group-hover:bg-black/55">
                    ▶
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="text-xs text-slate-300">{v.dateTime}</div>

                <h3 className="mt-2 line-clamp-2 text-base font-semibold text-white">
                  {v.title}
                </h3>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate">{v.channel}</span>
                  <span className="rounded-xl border border-white/10 bg-black/20 px-2 py-1">
                    Physics
                  </span>
                </div>

                {/* Action */}
                <div className="mt-4">
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95"
                  >
                    Watch on YouTube <span className="text-base">↗</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Footer hint */}
      <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-xs text-slate-300">
        Next: we can add search, filters (topic/date), and “Live lecture” meeting
        link cards.
      </div>
    </section>
  );
}