"use client";

import { useState } from "react";
import EmailLink from "./EmailLink";

type Text = { label: string; copied: string; address: string; app: string };

/** Opens a new email and also copies the address, for visitors who use neither Gmail nor a mail app. */
export default function EmailButton({ email, subject, t }: { email: string; subject: string; t: Text }) {
  const [status, setStatus] = useState<"idle" | "copied" | "shown">("idle");

  const copy = () => {
    if (!navigator.clipboard) return setStatus("shown");
    navigator.clipboard.writeText(email).then(
      () => setStatus("copied"),
      () => setStatus("shown"),
    );
  };

  return (
    <>
      <EmailLink className="mail" email={email} subject={subject} onOpen={copy}>
        {t.label}
      </EmailLink>
      <div className="mailhelp" aria-live="polite">
        {status !== "idle" && (
          <>
            {status === "copied" ? t.copied : t.address} <b>{email}</b>
            <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>{t.app}</a>
          </>
        )}
      </div>
    </>
  );
}
