import React, { useMemo, useState } from "react";
import FeePaymentModal from "../../fees/FeePaymentModal";

export default function FeesTab() {
  const [open, setOpen] = useState(false);

  const [history, setHistory] = useState([
    {
      id: 1,
      dateTime: "03 Mar 2026 • 11:10 AM",
      amount: 1200,
      status: "COMPLETED",
      ref: "TXN-PS-10293",
    },
    {
      id: 2,
      dateTime: "01 Mar 2026 • 06:35 PM",
      amount: 800,
      status: "PENDING",
      ref: "TXN-PS-10261",
    },
    {
      id: 3,
      dateTime: "22 Feb 2026 • 09:20 AM",
      amount: 1500,
      status: "COMPLETED",
      ref: "TXN-PS-10088",
    },
    {
      id: 4,
      dateTime: "15 Feb 2026 • 07:50 PM",
      amount: 500,
      status: "COMPLETED",
      ref: "TXN-PS-09971",
    },
    {
      id: 5,
      dateTime: "10 Feb 2026 • 04:15 PM",
      amount: 1000,
      status: "PENDING",
      ref: "TXN-PS-09812",
    },
    {
      id: 6,
      dateTime: "02 Feb 2026 • 08:05 AM",
      amount: 2000,
      status: "COMPLETED",
      ref: "TXN-PS-09640",
    },
  ]);

  const totalPaid = useMemo(
    () =>
      history
        .filter((x) => x.status === "COMPLETED")
        .reduce((sum, x) => sum + x.amount, 0),
    [history]
  );

  const totalPending = useMemo(
    () =>
      history
        .filter((x) => x.status === "PENDING")
        .reduce((sum, x) => sum + x.amount, 0),
    [history]
  );

  const lastPayment = useMemo(
    // newest completed (history is already newest-first after adding)
    () => history.find((x) => x.status === "COMPLETED"),
    [history]
  );

  const handlePayNow = () => setOpen(true);

  const handleCreatePending = (newRow) => {
    setHistory((prev) => [newRow, ...prev]);
  };

  const StatusBadge = ({ status }) => {
    const isCompleted = status === "COMPLETED";
    return (
      <span
        className={[
          "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
          isCompleted
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
            : "border-amber-500/20 bg-amber-500/10 text-amber-200",
        ].join(" ")}
      >
        <span
          className={[
            "h-2 w-2 rounded-full",
            isCompleted ? "bg-emerald-400" : "bg-amber-400",
          ].join(" ")}
        />
        {isCompleted ? "Completed" : "Pending"}
      </span>
    );
  };

  const Money = ({ value }) => (
    <span className="tabular-nums">₹ {Number(value).toLocaleString("en-IN")}</span>
  );

  return (
    <section className="space-y-6">
      {/* Modal */}
      <FeePaymentModal
        open={open}
        onClose={() => setOpen(false)}
        onCreatePending={handleCreatePending}
      />

      {/* Hero / Header */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-transparent p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
        <div className="pointer-events-none absolute -top-24 right-0 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-52 w-52 rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Fees
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Fee status, insights and payment history
            </p>
          </div>

          <button
            onClick={handlePayNow}
            className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 active:scale-[0.99]"
          >
            Fee Payment
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-300">Total Paid</div>
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
              Completed
            </span>
          </div>
          <div className="mt-2 text-2xl font-semibold text-white">
            <Money value={totalPaid} />
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Sum of all completed transactions
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-300">Pending Amount</div>
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
              Pending
            </span>
          </div>
          <div className="mt-2 text-2xl font-semibold text-white">
            <Money value={totalPending} />
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Amount awaiting confirmation
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-300">Last Payment</div>
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
              Latest
            </span>
          </div>
          <div className="mt-2 text-lg font-semibold text-white">
            {lastPayment ? lastPayment.dateTime : "—"}
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {lastPayment ? (
              <>
                <Money value={lastPayment.amount} /> • Completed
              </>
            ) : (
              "No records"
            )}
          </div>
        </div>
      </div>

      {/* History - Responsive (Cards on mobile, Table on desktop) */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-xl">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="text-sm font-semibold text-white">
              Payment History
            </div>
            <div className="text-xs text-slate-300">
              All fee transactions appear here
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
              Records: <span className="text-slate-100 font-semibold">{history.length}</span>
            </div>
          </div>
        </div>

        {/* MOBILE VIEW (Cards) */}
        <div className="block md:hidden">
          <div className="divide-y divide-white/10">
            {history.map((row) => (
              <div key={row.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      <Money value={row.amount} />
                      <span className="ml-2 text-[11px] text-slate-400">INR</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      {row.dateTime}
                    </div>
                    <div className="mt-1 text-xs text-slate-400 break-words">
                      {row.ref}
                      {row.receiptName ? (
                        <>
                          {" "}
                          • Receipt:{" "}
                          <span className="text-slate-200 font-medium">
                            {row.receiptName}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <StatusBadge status={row.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP/TABLET VIEW (Table) */}
        <div className="hidden md:block">
          {/* Table wrapper for horizontal scroll on mid screens */}
          <div className="w-full overflow-x-auto">
            <table className="min-w-[760px] w-full">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Date &amp; Time
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Reference
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {history.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-white/[0.04]"
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-white">
                        {row.dateTime}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {row.receiptName ? (
                          <>
                            Receipt:{" "}
                            <span className="text-slate-200 font-medium">
                              {row.receiptName}
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-200 font-medium">
                        {row.ref}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {row.status === "COMPLETED"
                          ? "Confirmed payment record"
                          : "Awaiting verification"}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-white">
                        <Money value={row.amount} />
                      </div>
                      <div className="mt-1 text-xs text-slate-400">INR</div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end">
                        <StatusBadge status={row.status} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer hint */}
          <div className="border-t border-white/10 px-6 py-3 text-xs text-slate-400">
            Tip: On smaller screens, swipe horizontally to see full table.
          </div>
        </div>
      </div>
    </section>
  );
}