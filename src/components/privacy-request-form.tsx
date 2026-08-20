"use client";

import { useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";

const REQUEST_TYPES = [
  { value: "access", label: "Access a copy of my data" },
  { value: "rectification", label: "Correct my data" },
  { value: "erasure", label: "Delete my data" },
  { value: "restriction", label: "Restrict processing" },
  { value: "portability", label: "Portability" },
  { value: "objection", label: "Object to processing" },
  { value: "ccpa-delete", label: "California: request deletion" },
  { value: "other", label: "Other privacy request" },
] as const;

export function PrivacyRequestForm() {
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState("access");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      const response = await fetch("/api/privacy/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, requestType, details }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
      };
      if (!response.ok || !data.ok) {
        setError("Could not submit the request. Please email support instead.");
        return;
      }
      setMessage(
        `Request received. Reference: ${data.reference}. We will reply to ${email}.`,
      );
      setDetails("");
    } catch {
      setError("Network error - please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-3 rounded-2xl border border-navy-800/50 bg-navy-900/70 p-5"
    >
      <div className="flex items-center gap-2 text-sm font-semibold">
        <ShieldCheck className="w-4 h-4 text-cyan-400" />
        Submit a data request
      </div>
      <input
        type="email"
        required
        placeholder="Email used with your account"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="mq-input w-full"
      />
      <select
        value={requestType}
        onChange={(event) => setRequestType(event.target.value)}
        className="mq-input w-full"
      >
        {REQUEST_TYPES.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
      <textarea
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        placeholder="Optional: add context so we can verify and fulfil the request."
        rows={3}
        className="mq-input w-full resize-y"
      />
      <button
        type="submit"
        disabled={loading || !email}
        className="mq-pink-btn w-full py-2.5 disabled:opacity-50"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        Submit
      </button>
      {message && <p className="text-xs text-emerald-400">{message}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </form>
  );
}
