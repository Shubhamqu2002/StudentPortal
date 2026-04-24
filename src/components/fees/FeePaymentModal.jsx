// src/fees/FeePaymentModal.jsx
import React, { useMemo, useRef, useState } from "react";

export default function FeePaymentModal({ open, onClose, onCreatePending }) {
  const amount = 500;

  // steps: choose -> qr -> receipt
  const [mode, setMode] = useState("cash"); // cash | qr
  const [step, setStep] = useState("choose");
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState("");
  const [busy, setBusy] = useState(false);

  const fileInputRef = useRef(null);

  const qrImage = useMemo(() => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#22d3ee"/>
            <stop offset="1" stop-color="#6366f1"/>
          </linearGradient>
          <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity="0.5"/>
          </filter>
        </defs>
        <rect width="320" height="320" rx="28" fill="#0b1220"/>
        <rect x="16" y="16" width="288" height="288" rx="22" fill="url(#g)" opacity="0.25"/>
        <rect x="28" y="28" width="264" height="264" rx="18" fill="#0f172a" filter="url(#s)"/>
        <rect x="44" y="44" width="232" height="232" rx="14" fill="#0b1220"/>
        <g fill="#e2e8f0" opacity="0.95">
          ${Array.from({ length: 18 })
            .map((_, r) =>
              Array.from({ length: 18 })
                .map((__, c) => {
                  const x = 56 + c * 12;
                  const y = 56 + r * 12;
                  const v = (r * 17 + c * 11 + (r % 3) * 7) % 9;
                  if (v === 0 || v === 3 || v === 6) {
                    return `<rect x="${x}" y="${y}" width="8" height="8" rx="2" />`;
                  }
                  return "";
                })
                .join("")
            )
            .join("")}
        </g>
        <g fill="#22d3ee" opacity="0.9">
          <rect x="58" y="58" width="52" height="52" rx="10" />
          <rect x="210" y="58" width="52" height="52" rx="10" />
          <rect x="58" y="210" width="52" height="52" rx="10" />
        </g>
        <g fill="#0b1220" opacity="0.95">
          <rect x="70" y="70" width="28" height="28" rx="8" />
          <rect x="222" y="70" width="28" height="28" rx="8" />
          <rect x="70" y="222" width="28" height="28" rx="8" />
        </g>
      </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, []);

  const reset = () => {
    setMode("cash");
    setStep("choose");
    setReceiptFile(null);
    setReceiptPreview("");
    setBusy(false);
  };

  const safeClose = () => {
    reset();
    onClose?.();
  };

  const formatNow = () => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const mon = months[d.getMonth()];
    const year = d.getFullYear();
    let hours = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    const hh = String(hours).padStart(2, "0");
    return `${day} ${mon} ${year} • ${hh}:${mins} ${ampm}`;
  };

  const makePendingRow = (extra = {}) => {
    const id = Date.now();
    const ref = `TXN-PS-${String(Math.floor(10000 + Math.random() * 90000))}`;
    return {
      id,
      dateTime: formatNow(),
      amount,
      status: "PENDING",
      ref,
      ...extra,
    };
  };

  const handlePay = async () => {
    if (busy) return;
    setBusy(true);

    try {
      if (mode === "cash") {
        const newRow = makePendingRow({ method: "CASH" });
        onCreatePending?.(newRow);
        safeClose();
        return;
      }
      setStep("qr");
    } finally {
      setBusy(false);
    }
  };

  const handleDoneAfterQR = () => setStep("receipt");

  const onPickReceipt = (file) => {
    if (!file) return;
    setReceiptFile(file);
    setReceiptPreview(URL.createObjectURL(file));
  };

  const handleSubmitReceipt = async () => {
    if (!receiptFile || busy) return;
    setBusy(true);

    try {
      const newRow = makePendingRow({
        method: "QR",
        receiptName: receiptFile.name,
      });
      onCreatePending?.(newRow);
      safeClose();
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-start justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <button
        aria-label="Close modal backdrop"
        onClick={safeClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* 
        ✅ MODAL POSITION (UPPER SIDE)
        - items-start on wrapper
        - mt-6/mt-10 for top spacing
        - max-h with internal scroll so it never goes out of screen
      */}
      <div className="relative mt-6 w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0b1220]/90 shadow-2xl shadow-black/40 backdrop-blur-xl sm:mt-10">
        {/* Top glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-3xl" />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <div className="text-base font-semibold text-white">Fee Payment</div>
            <div className="mt-1 text-xs text-slate-300">
              Pay securely • Amount:{" "}
              <span className="text-slate-100 font-semibold">₹ {amount}</span>
            </div>
          </div>

          <button
            onClick={safeClose}
            className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            ✕
          </button>
        </div>

        {/* Body (scrollable if content is tall) */}
        <div className="relative max-h-[calc(100vh-160px)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {/* STEP: choose */}
          {step === "choose" && (
            <div className="space-y-5">
              {/* Amount card */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-300">Payable Amount</div>
                    <div className="mt-1 text-2xl font-semibold text-white">
                      ₹ {amount}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
                    INR
                  </div>
                </div>
                <div className="mt-3 text-xs text-slate-400">
                  Select a payment method below and continue.
                </div>
              </div>

              {/* Payment methods */}
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Payment Method
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={() => setMode("cash")}
                    className={[
                      "rounded-3xl border p-4 text-left transition",
                      mode === "cash"
                        ? "border-cyan-500/30 bg-cyan-500/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">
                        Cash
                      </div>
                      <span
                        className={[
                          "h-2.5 w-2.5 rounded-full",
                          mode === "cash" ? "bg-cyan-400" : "bg-white/20",
                        ].join(" ")}
                      />
                    </div>
                    <div className="mt-2 text-xs text-slate-300">
                      Create a pending entry instantly.
                    </div>
                    <div className="mt-3 inline-flex items-center rounded-2xl border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
                      Instant pending
                    </div>
                  </button>

                  <button
                    onClick={() => setMode("qr")}
                    className={[
                      "rounded-3xl border p-4 text-left transition",
                      mode === "qr"
                        ? "border-indigo-500/30 bg-indigo-500/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">QR</div>
                      <span
                        className={[
                          "h-2.5 w-2.5 rounded-full",
                          mode === "qr" ? "bg-indigo-400" : "bg-white/20",
                        ].join(" ")}
                      />
                    </div>
                    <div className="mt-2 text-xs text-slate-300">
                      Scan QR → Done → Upload receipt.
                    </div>
                    <div className="mt-3 inline-flex items-center rounded-2xl border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-300">
                      QR flow
                    </div>
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={safeClose}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Cancel
                </button>

                <button
                  onClick={handlePay}
                  disabled={busy}
                  className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:opacity-60"
                >
                  {busy
                    ? "Processing..."
                    : mode === "cash"
                    ? "Pay (Cash)"
                    : "Pay (QR)"}
                </button>
              </div>
            </div>
          )}

          {/* STEP: qr */}
          {step === "qr" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Scan & Pay
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      Scan the QR to pay{" "}
                      <span className="text-slate-100 font-semibold">
                        ₹ {amount}
                      </span>
                      . After payment, click{" "}
                      <span className="text-slate-100 font-semibold">
                        Done
                      </span>
                      .
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
                    QR Mode
                  </div>
                </div>
              </div>

              <div className="mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-black/20 p-4">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <img
                    src={qrImage}
                    alt="QR Code"
                    className="mx-auto h-auto w-full max-w-[320px] rounded-2xl"
                  />
                </div>
                <div className="mt-3 text-center text-xs text-slate-400">
                  Replace this image with your real UPI QR.
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={() => setStep("choose")}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Back
                </button>

                <button
                  onClick={handleDoneAfterQR}
                  className="rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10 transition hover:opacity-95"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* STEP: receipt */}
          {step === "receipt" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Upload Receipt
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      Upload receipt/screenshot to submit. This will create a{" "}
                      <span className="text-amber-200 font-semibold">
                        Pending
                      </span>{" "}
                      entry.
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
                    Verify later
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-dashed border-white/15 bg-black/20 p-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    onPickReceipt(f);
                  }}
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      Receipt File
                    </div>
                    <div className="mt-1 text-xs text-slate-400 break-words">
                      {receiptFile ? (
                        <>
                          Selected:{" "}
                          <span className="text-slate-200 font-medium">
                            {receiptFile.name}
                          </span>
                        </>
                      ) : (
                        "No file selected"
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                  >
                    Choose Image
                  </button>
                </div>

                {receiptPreview ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                    <img
                      src={receiptPreview}
                      alt="Receipt preview"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-center text-xs text-slate-400">
                    Preview will appear here
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={() => setStep("qr")}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Back
                </button>

                <button
                  onClick={handleSubmitReceipt}
                  disabled={!receiptFile || busy}
                  className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:opacity-95 disabled:opacity-60"
                >
                  {busy ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom safe area */}
        <div className="h-2" />
      </div>
    </div>
  );
}