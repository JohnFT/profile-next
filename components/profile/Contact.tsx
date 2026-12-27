"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Content } from "@/lib/profile/content/types";
import { asset } from "@/lib/profile/asset";
import { track } from "@/lib/profile/track";
import { Sweep } from "./Sections";

export const EMAIL = "johnafonseca@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/john-alexander-fonseca/";
// FormSubmit relays the form to EMAIL with no backend or API key. The first submission
// sends an activation email to EMAIL; nothing is delivered until that link is clicked.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export default function Contact({ t, cvFile }: { t: Content["contact"]; cvFile: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const started = useRef(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!form.reportValidity()) return;
    // Honeypot: hidden from people, but bots that fill every field fill this one too. Pretend it worked.
    if (data.get("website")) {
      setStatus("sent");
      form.reset();
      return;
    }
    const name = String(data.get("name")), email = String(data.get("email"));
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: String(data.get("message")),
          _subject: `Portfolio contact from ${name}`,
          _replyto: email,
          _template: "table",
          _honey: "",
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(body.success) !== "true") throw new Error("FormSubmit rejected the message");
      setStatus("sent");
      form.reset();
      track("enviar-mensaje");
    } catch {
      setStatus("error");
      track("contacto-error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contactTitle">
      <Sweep />
      <div className="cwrap">
        <div className="cintro">
          <div className="tag">{t.tag}</div>
          <h2 id="contactTitle">
            {t.title[0]} <em>{t.title[1]}</em>
          </h2>
          <p>{t.text}</p>
          <div className="looking">
            <small>{t.openTo}</small>
            <p>{t.openToText}</p>
          </div>
          <ul className="clinks">
            <li>
              <span>{t.rows.email}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span>{t.rows.linkedin}</span>
              <a href={LINKEDIN} target="_blank" rel="noopener">
                john-alexander-fonseca ↗
              </a>
            </li>
            <li>
              <span>{t.rows.github}</span>
              <a href="https://github.com/JohnFT" target="_blank" rel="noopener">
                JohnFT ↗
              </a>
            </li>
            <li>
              <span>{t.rows.cv}</span>
              <a className="cvrow" download={cvFile} href={asset(cvFile)}>
                {t.rows.cvLink}
              </a>
            </li>
            <li>
              <span>{t.rows.english}</span>
              <b>{t.rows.englishValue}</b>
            </li>
            <li>
              <span>{t.rows.based}</span>
              <b>{t.rows.basedValue}</b>
            </li>
          </ul>
        </div>
        <form
          id="cform"
          noValidate
          onSubmit={submit}
          onFocus={() => {
            if (!started.current) {
              started.current = true;
              track("contacto-inicio");
            }
          }}
        >
          <label>
            {t.form.name}
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            {t.form.email}
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            {t.form.message}
            <textarea name="message" rows={5} required />
          </label>
          <div className="hp" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.form.sending : t.form.send}
          </button>
          <p id="cstatus" aria-live="polite" className={status === "sent" ? "ok" : status === "error" ? "err" : undefined}>
            {status === "sent" && t.form.sent}
            {status === "error" && (
              <>
                {t.form.error} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
