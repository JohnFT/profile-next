"use client";

import { useState, type SubmitEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries";

const EMAIL = "johnafonseca@gmail.com";
// FormSubmit relays the form to EMAIL with no backend or API key. The first submission
// sends an activation email to EMAIL; nothing is delivered until that link is clicked.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const inputClass =
  "w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm text-text placeholder:text-text-subtle outline-none transition-colors focus:border-accent";

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  // Honeypot: hidden from people, but bots that fill every field fill this one too.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (website) {
      // Pretend it worked so the bot has no reason to retry; nothing is sent.
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio contact from ${name}`,
          _replyto: email,
          _template: "table",
          _honey: website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) !== "true") throw new Error("FormSubmit rejected the message");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      <div>
        <label htmlFor="name" className="block font-mono text-xs tracking-wider text-text-muted uppercase">
          {dict.mail.formName}
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${inputClass} mt-2`}
        />
      </div>
      <div>
        <label htmlFor="email" className="block font-mono text-xs tracking-wider text-text-muted uppercase">
          {dict.mail.formEmail}
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`${inputClass} mt-2`}
        />
      </div>
      <div>
        <label htmlFor="message" className="block font-mono text-xs tracking-wider text-text-muted uppercase">
          {dict.mail.formMessage}
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} mt-2 resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        data-umami-event="enviar-mensaje"
        className="w-full rounded-lg bg-accent px-5 py-3 font-mono text-xs font-semibold tracking-wider text-on-accent uppercase transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? dict.mail.formSending : dict.mail.formSubmit}
      </button>
      <p aria-live="polite" className="min-h-5 text-sm">
        {status === "sent" && <span className="text-accent">{dict.mail.formSent}</span>}
        {status === "error" && (
          <span className="text-red-400">
            {dict.mail.formError}{" "}
            <a href={`mailto:${EMAIL}`} className="underline hover:text-accent">
              {EMAIL}
            </a>
          </span>
        )}
      </p>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
    </form>
  );
}
