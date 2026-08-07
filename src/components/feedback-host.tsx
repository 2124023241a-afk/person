"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import type { ConfirmRequest, ToastKind, ToastMessage } from "@/lib/toast";

let toastId = 0;

function ToastIcon({ kind }: { kind: ToastKind }) {
  if (kind === "success") return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
  if (kind === "error") return <AlertCircle className="w-4 h-4 text-red-400" />;
  if (kind === "info") return <Info className="w-4 h-4 text-cyan-400" />;
  return <Info className="w-4 h-4 text-cyan-400" />;
}

export default function FeedbackHost() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null);
  const [typedText, setTypedText] = useState("");
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onToast(event: Event) {
      const detail = (event as CustomEvent).detail as { message: string; kind?: ToastKind };
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, message: detail.message, kind: detail.kind || "info" }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    }
    function onConfirm(event: Event) {
      setConfirm((event as CustomEvent).detail as ConfirmRequest);
      setTypedText("");
    }
    window.addEventListener("mq-toast", onToast);
    window.addEventListener("mq-confirm", onConfirm);
    return () => {
      window.removeEventListener("mq-toast", onToast);
      window.removeEventListener("mq-confirm", onConfirm);
    };
  }, []);

  useEffect(() => {
    if (!confirm) return;
    const node = confirmRef.current;
    const first = node?.querySelector<HTMLElement>("button");
    first?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setConfirm(null);
      if (event.key === "Tab" && node) {
        const focusable = Array.from(node.querySelectorAll<HTMLElement>("button"));
        if (focusable.length === 0) return;
        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [confirm]);

  function runConfirm() {
    const current = confirm;
    if (!current || (current.confirmText && typedText !== current.confirmText)) return;
    setConfirm(null);
    setTypedText("");
    void current.onConfirm();
  }

  return (
    <>
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-2" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex w-[min(22rem,calc(100vw-2rem))] items-center gap-2.5 rounded-xl border border-white/10 bg-[#1b1d23]/95 p-3 text-xs text-slate-200 shadow-2xl animate-fade-up"
          >
            <ToastIcon kind={toast.kind} />
            <span className="flex-1 leading-relaxed">{toast.message}</span>
            <button
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="shrink-0 rounded-md p-1 text-slate-500 hover:text-slate-200 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {confirm && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setConfirm(null)}
        >
          <div
            ref={confirmRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mq-confirm-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm mq-surface rounded-2xl p-6 shadow-2xl animate-fade-up"
          >
            <div className="flex items-start gap-3 mb-4">
              <span className={"mq-icon-tile w-9 h-9 shrink-0 " + (confirm.danger ? "text-red-400" : "text-indigo-400")}>
                <AlertTriangle className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <h2 id="mq-confirm-title" className="text-sm font-semibold text-slate-100 mb-1 break-words">
                  {confirm.title || ""}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed break-words">{confirm.message}</p>
              </div>
            </div>
            {confirm.confirmText && (
              <div className="mb-4">
                <label htmlFor="mq-confirm-text" className="block text-[10px] text-slate-500 mb-1.5">
                  {confirm.confirmTextLabel || "Type to confirm"}
                </label>
                <input
                  id="mq-confirm-text"
                  value={typedText}
                  onChange={(e) => setTypedText(e.target.value)}
                  className="mq-input"
                  autoComplete="off"
                />
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirm(null)}
                className="mq-ghost-btn px-4 py-2"
              >
                {confirm.cancelLabel}
              </button>
              <button
                onClick={runConfirm}
                disabled={Boolean(confirm.confirmText && typedText !== confirm.confirmText)}
                className={"px-4 py-2 rounded-[10px] text-xs font-semibold text-white transition-colors " + (confirm.danger ? "bg-red-600 hover:bg-red-500" : "bg-indigo-500 hover:bg-indigo-400")}
              >
                {confirm.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
