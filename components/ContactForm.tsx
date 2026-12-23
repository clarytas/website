"use client";
import { useEffect, useState } from "react";

// The form posts to /contact.php (public/contact.php), a small PHP script on the same hosting
// that emails the message to the Clarytas team. No third-party service is involved.

const label = { fontSize: "14px", color: "#334155" } as const;
const field = { display: "flex", flexDirection: "column", gap: "8px" } as const;
const row = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" } as const;

// Links such as /contact/?topic=pricing open the form with that subject selected.
const TOPICS: [string, string][] = [
  ["demo", "Request a demo"],
  ["pricing", "Pricing and service levels"],
  ["report", "A redacted report"],
  ["investigation", "A specific investigation"],
  ["supply-chain", "Supply chain and suppliers"],
  ["coverage", "Countries and data coverage"],
  ["security", "Security documentation"],
  ["access", "API access and integration"],
  ["training", "Training"],
  ["other", "Something else"],
];

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0][1]);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    const hit = TOPICS.find(([k]) => k === t);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the page is static, the address is only known in the browser
    if (hit) setTopic(hit[1]);
  }, []);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/contact.php", { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div role="status" style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start", padding: "40px 0" }}>
        <span
          aria-hidden="true"
          style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(14,165,200,.14)", color: "#2457E8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}
        >
          ✓
        </span>
        <h2 style={{ margin: 0, fontSize: "30px", fontWeight: 300, color: "#0B1736" }}>Thank you. We have your message.</h2>
        <p style={{ margin: 0, color: "#475569", lineHeight: 1.6 }}>
          A member of our team will get back to you by email. If it is urgent, write to office@clarytas.com.
        </p>
        <button
          onClick={() => setState("idle")}
          style={{ marginTop: "8px", border: "1px solid rgba(27,58,107,.25)", background: "transparent", color: "#0B1736", padding: "12px 20px", borderRadius: "999px", font: "500 15px var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}
        >
          Send another message
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div style={row}>
        <div style={field}>
          <label htmlFor="c-name" style={label}>Full name</label>
          <input id="c-name" name="name" type="text" className="fi" autoComplete="name" required maxLength={120} />
        </div>
        <div style={field}>
          <label htmlFor="c-email" style={label}>Work email</label>
          <input id="c-email" name="email" type="email" className="fi" autoComplete="email" required maxLength={160} />
        </div>
      </div>
      <div style={row}>
        <div style={field}>
          <label htmlFor="c-company" style={label}>Company</label>
          <input id="c-company" name="company" type="text" className="fi" autoComplete="organization" required maxLength={160} />
        </div>
        <div style={field}>
          <label htmlFor="c-role" style={label}>Job title <span style={{ color: "#64748B" }}>(optional)</span></label>
          <input id="c-role" name="role" type="text" className="fi" autoComplete="organization-title" maxLength={120} />
        </div>
      </div>
      <div style={field}>
        <label htmlFor="c-topic" style={label}>How can we help?</label>
        <select id="c-topic" name="topic" className="fi" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {TOPICS.map(([k, label]) => <option key={k}>{label}</option>)}
        </select>
        <span style={{ fontSize: "14px", color: "#475569" }}>Want to refer clients or resell? <a href="/partners/#apply">Use the partner form</a>.</span>
      </div>
      <div style={field}>
        <label htmlFor="c-msg" style={label}>Message</label>
        <textarea id="c-msg" name="message" className="fi" rows={4} maxLength={5000} placeholder="What do you screen today, and what would you like to improve?" />
      </div>
      {/* Spam trap: people never see or fill this field. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="c-ok" style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#475569", lineHeight: 1.5 }}>
        <input id="c-ok" name="consent" value="yes" type="checkbox" required style={{ width: "20px", height: "20px", margin: "1px 0 0", accentColor: "#1F5BFF" }} />
        <span>
          I agree that Clarytas may use these details to reply to my request. See our <a href="/privacy/">privacy notice</a>.
        </span>
      </label>
      {state === "error" && (
        <p role="alert" style={{ margin: 0, color: "#DC2626", fontSize: "14px", lineHeight: 1.5 }}>
          We could not send your message just now. Please try again in a minute, or write to <a href="mailto:office@clarytas.com">office@clarytas.com</a>.
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        style={{
          alignSelf: "flex-start",
          background: "linear-gradient(135deg,#1F5BFF,#2F7BFF)",
          color: "#FFFFFF",
          font: "600 15px var(--font-inter), system-ui, sans-serif",
          padding: "15px 28px",
          borderRadius: "999px",
          border: 0,
          cursor: state === "sending" ? "wait" : "pointer",
          opacity: state === "sending" ? 0.7 : 1,
          boxShadow: "0 8px 30px rgba(31,91,255,.45)",
        }}
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
