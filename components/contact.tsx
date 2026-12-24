"use client";

import { ArrowUpRight } from "lucide-react";
import { type FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus("");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (result.ok) {
        form.reset();
        setStatus("Thanks, your message has been sent.");
      } else if (result.status === 429) {
        setStatus("Too many requests. Try again in 15 minutes or email me directly.");
      } else if (result.status === 400) {
        setStatus("Check your email address and the length of each field.");
      } else throw new Error();
    } catch {
      setStatus("Couldn’t send your message. Please email me directly.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <label>
        Name
        <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
      </label>
      <label>
        Email
        <input type="email" autoComplete="email" name="email" required />
      </label>
      <label>
        Subject
        <input name="subject" required minLength={2} maxLength={150} />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required minLength={10} maxLength={5000} />
      </label>
      <button className="button primary" type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send message"} <ArrowUpRight size={18} />
      </button>
      <div role="status">{status}</div>
    </form>
  );
}
