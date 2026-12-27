"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/profile/content/types";
import { useProfile } from "./ProfileProvider";

const targets = ["#story", "#career", "#cases", "#apps", "#skills", "#certs", "#contact"];

export default function Nav({ t, otherLang }: { t: Content["nav"]; otherLang: { href: string; code: string } }) {
  const { where, paused, togglePaused } = useProfile();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!trigger.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onFocus = (e: FocusEvent) => {
      if (!menu.current?.contains(e.target as Node) && !trigger.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  const label = where.how ? t.howIWork : t.labels[where.index] ?? t.labels[0];

  return (
    <nav>
      <a href="#story" className="brand">
        JF<span>.</span>
      </a>
      <button ref={trigger} id="indexBtn" aria-expanded={open} aria-controls="index" aria-label={t.menu} onClick={() => setOpen((v) => !v)}>
        <span id="where">{label}</span>　☰
      </button>
      <div id="index" ref={menu} hidden={!open}>
        {t.labels.map((name, i) => (
          <a key={targets[i]} href={targets[i]} aria-current={i === where.index ? "location" : undefined}>
            <small>0{i}</small>
            {name} <span>↘</span>
          </a>
        ))}
      </div>
      <a className="langswitch" href={otherLang.href} hrefLang={otherLang.code} lang={otherLang.code}>
        {t.switchLang}
      </a>
      <button id="pause" onClick={togglePaused}>
        {paused ? t.play : t.pause}
      </button>
      <a className="gold" href="#contact">
        {t.contactCta}
      </a>
    </nav>
  );
}
