"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FALLBACK, HELLO, QA } from "@/lib/assistant";

type Msg = { you?: boolean; text: string; link?: string; href?: string };

const bot: React.CSSProperties = {
  alignSelf: "flex-start",
  maxWidth: "88%",
  background: "rgba(255,255,255,.05)",
  border: "1px solid rgba(160,190,255,.14)",
  borderRadius: "14px 14px 14px 4px",
  padding: "10px 12px",
  fontSize: "14px",
  lineHeight: 1.5,
  color: "#E8EEFA",
};
const you: React.CSSProperties = {
  alignSelf: "flex-end",
  maxWidth: "85%",
  background: "#1F5BFF",
  borderRadius: "14px 14px 4px 14px",
  padding: "10px 12px",
  fontSize: "14px",
  lineHeight: 1.5,
  color: "#FFFFFF",
};
const chip: React.CSSProperties = {
  textAlign: "left",
  background: "rgba(94,227,245,.06)",
  border: "1px solid rgba(94,227,245,.28)",
  color: "#DDF7FB",
  borderRadius: "999px",
  padding: "8px 12px",
  font: "13px var(--font-inter), system-ui, sans-serif",
  cursor: "pointer",
  minHeight: "36px",
};

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [log]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (q: string, fixed?: number) => {
    const t = q.toLowerCase();
    let k = fixed ?? QA.findIndex((x) => x.keys.some((w) => t.includes(w)));
    const ans = k >= 0 ? { text: QA[k].a, link: QA[k].link, href: QA[k].href } : { text: FALLBACK.a, link: FALLBACK.link, href: FALLBACK.href };
    setLog((l) => [...l, { you: true, text: q }, ans]);
    setText("");
  };

  const msgs: Msg[] = [{ text: HELLO }, ...log];

  return (
    <div style={{ position: "fixed", right: "24px", bottom: "24px", zIndex: 50, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" }}>
      {open && (
        <div
          role="dialog"
          aria-label="Ask Clarytas"
          style={{
            width: "380px",
            maxWidth: "calc(100vw - 48px)",
            height: "560px",
            maxHeight: "calc(100vh - 120px)",
            display: "flex",
            flexDirection: "column",
            background: "rgba(8,14,36,.98)",
            border: "1px solid rgba(160,190,255,.2)",
            borderRadius: "20px",
            boxShadow: "0 40px 100px rgba(0,0,0,.6), 0 0 0 1px rgba(94,227,245,.06)",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", borderBottom: "1px solid rgba(160,190,255,.12)" }}>
            <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(36,87,232,.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src="/brand/clarytas-mark.png" alt="" width={20} height={20} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
              <b style={{ fontSize: "14.5px", fontWeight: 600 }}>Ask Clarytas</b>
              <span style={{ fontSize: "12px", color: "#8FA0C2" }}>Instant answers · a person follows up</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              style={{ marginLeft: "auto", width: "40px", height: "40px", borderRadius: "50%", border: "1px solid rgba(160,190,255,.2)", background: "transparent", color: "#C9D4E6", cursor: "pointer", fontSize: "16px" }}
            >
              ×
            </button>
          </div>
          <div ref={list} aria-live="polite" style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {msgs.map((m, i) => (
              <div key={i} style={m.you ? you : bot}>
                <span>{m.text}</span>
                {m.href && (
                  <Link href={m.href} onClick={() => setOpen(false)} style={{ display: "block", marginTop: "8px", color: "#5EE3F5", fontWeight: 500 }}>
                    {m.link} →
                  </Link>
                )}
              </div>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingTop: "4px" }}>
              {QA.map((x, i) => (
                <button key={x.q} onClick={() => ask(x.q, i)} style={chip}>
                  {x.q}
                </button>
              ))}
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = text.trim();
              if (q) ask(q);
            }}
            style={{ display: "flex", gap: "8px", padding: "12px", borderTop: "1px solid rgba(160,190,255,.12)" }}
          >
            <label htmlFor="a-input" className="sr-only">
              Your question
            </label>
            <input id="a-input" className="fi" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question…" style={{ padding: "10px 12px" }} />
            <button
              type="submit"
              aria-label="Send"
              style={{ flexShrink: 0, width: "46px", borderRadius: "12px", border: 0, background: "#1F5BFF", color: "#FFFFFF", fontSize: "16px", cursor: "pointer" }}
            >
              ↑
            </button>
          </form>
        </div>
      )}
      <button
        ref={toggle}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close the Clarytas assistant" : "Open the Clarytas assistant"}
        aria-expanded={open}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          height: "52px",
          padding: "0 20px 0 8px",
          borderRadius: "999px",
          border: "1px solid rgba(94,227,245,.35)",
          background: "rgba(8,14,36,.92)",
          color: "#FFFFFF",
          font: "500 14.5px var(--font-inter), system-ui, sans-serif",
          cursor: "pointer",
          boxShadow: "0 12px 40px rgba(31,91,255,.35)",
        }}
      >
        <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(36,87,232,.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/brand/clarytas-mark.png" alt="" width={22} height={22} />
        </span>
        Ask Clarytas
      </button>
    </div>
  );
}
