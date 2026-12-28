"use client";

import type { ReactNode } from "react";

type Props = { email: string; subject: string; className?: string; onOpen?: () => void; children: ReactNode };

/**
 * On computers mailto: often does nothing (no mail app set up), so the link opens a new Gmail message in a tab.
 * Phones and tablets do have a mail app, so there it uses mailto:.
 */
export default function EmailLink({ email, subject, className, onOpen, children }: Props) {
  const su = encodeURIComponent(subject);
  return (
    <a
      className={className}
      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${su}`}
      target="_blank"
      rel="noopener"
      onClick={(e) => {
        onOpen?.();
        if (matchMedia("(hover: none) and (pointer: coarse)").matches) {
          e.preventDefault();
          location.href = `mailto:${email}?subject=${su}`;
        }
      }}
    >
      {children}
    </a>
  );
}
