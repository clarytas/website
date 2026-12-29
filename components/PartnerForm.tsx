"use client";
import { useEffect, useState } from "react";

// Partner applications. Posts to /contact.php with form=partner, so the email subject starts with [Partner]
// and never mixes with demo requests.
const TYPES: [string, string][] = [
  ["refer", "Refer clients"],
  ["resell", "Resell or white-label"],
  ["integrate", "Integrate with our software"],
  ["teach", "Training"],
  ["unsure", "Not sure yet"],
];
const CLIENTS = ["1 to 10", "11 to 50", "51 to 200", "More than 200"];

export default function PartnerForm() {
  const [type, setType] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the page is static, the address is only known in the browser
    if (TYPES.some(([k]) => k === t)) setType(t!);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/contact.php", { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "failed");
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div role="status" className="pf pf-done">
        <h3>Thank you. We have your application.</h3>
        <p>Our team will reply by email about the program that fits your firm.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="pf">
      <input type="hidden" name="form" value="partner" />
      <div className="pf-f">
        <label htmlFor="p-name">Full name</label>
        <input id="p-name" name="name" className="fi" autoComplete="name" required maxLength={120} />
      </div>
      <div className="pf-f">
        <label htmlFor="p-email">Work email</label>
        <input id="p-email" name="email" type="email" className="fi" autoComplete="email" required maxLength={160} />
      </div>
      <div className="pf-f">
        <label htmlFor="p-company">Firm</label>
        <input id="p-company" name="company" className="fi" autoComplete="organization" required maxLength={160} />
      </div>
      <div className="pf-f">
        <label htmlFor="p-country">Country</label>
        <input id="p-country" name="country" className="fi" autoComplete="country-name" required maxLength={80} />
      </div>
      <div className="pf-f">
        <label htmlFor="p-type">Type of partnership</label>
        <select id="p-type" name="partner_type" className="fi" required value={type} onChange={(e) => setType(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </div>
      <div className="pf-f">
        <label htmlFor="p-clients">How many clients do you have?</label>
        <select id="p-clients" name="clients" className="fi" required defaultValue="">
          <option value="" disabled>Choose a range</option>
          {CLIENTS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {/* Spam trap: people never see or fill this field. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor="p-website">Website</label>
        <input id="p-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="p-ok" className="pf-ok pf-wide">
        <input id="p-ok" name="consent" value="yes" type="checkbox" required />
        <span>I agree that Clarytas may use these details to reply to my application. See our <a href="/privacy/">privacy notice</a>.</span>
      </label>
      {state === "error" && (
        <p role="alert" className="pf-err pf-wide">
          We could not send your application just now. Please try again in a minute, or write to <a href="mailto:office@clarytas.com">office@clarytas.com</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn-primary pf-wide">{state === "sending" ? "Sending…" : "Send application"}</button>
    </form>
  );
}
