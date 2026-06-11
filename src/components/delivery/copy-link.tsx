"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyLink({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);
  const path = `/d/${token}`;

  async function copy() {
    const url =
      typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable (e.g. non-secure context); ignore.
    }
  }

  return (
    <div className="flex items-center gap-2">
      <code className="truncate rounded-md border border-line bg-surface-2 px-2 py-1 text-[12px] text-faint">
        {path}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy delivery link"
        className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-[12px] text-faint transition-colors hover:text-white"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-400" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
