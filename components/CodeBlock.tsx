"use client";
import { useState } from "react";

// A code sample with a copy button, used on the Developers pages.
export default function CodeBlock({ label, code }: { label: string; code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser blocked the clipboard: the text can still be selected by hand.
    }
  }
  return (
    <div className="cb">
      <div className="cb-head">
        <span>{label}</span>
        <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre tabIndex={0} aria-label={label}><code>{code}</code></pre>
    </div>
  );
}
