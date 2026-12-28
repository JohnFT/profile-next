"use client";

import { useEffect } from "react";
import { track } from "@/lib/profile/track";

// Page-wide Umami events: sections viewed and time spent, scroll depth, roles/projects opened and outbound links.
// Event names are kept from v1 so the dashboard history stays comparable.
const ids = ["story", "impact", "career", "cases", "apps", "skills", "journey", "stack", "certs", "contact"];

export default function Analytics() {
  useEffect(() => {
    const seen = new Set<string>(), since: Record<string, number> = {};
    const flush = (id: string) => {
      const sec = Math.round((performance.now() - since[id]) / 1000);
      delete since[id];
      if (sec > 2) track("seccion-tiempo", { seccion: id, segundos: sec });
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const id = e.target.id;
          const visible = e.isIntersecting && (e.intersectionRect.height >= innerHeight * 0.35 || e.intersectionRatio >= 0.6);
          if (visible) {
            if (since[id]) return;
            since[id] = performance.now();
            if (!seen.has(id)) {
              seen.add(id);
              track("seccion-vista", { seccion: id });
            }
          } else if (since[id]) flush(id);
        }),
      { threshold: [0, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onHide = () => Object.keys(since).forEach(flush);

    const hit = new Set<number>();
    const onScroll = () => {
      const p = (100 * scrollY) / (document.documentElement.scrollHeight - innerHeight);
      for (const m of [25, 50, 75, 100]) {
        if (p >= m - 1 && !hit.has(m)) {
          hit.add(m);
          track("scroll-profundidad", { porcentaje: m });
        }
      }
    };

    const details = [...document.querySelectorAll<HTMLDetailsElement>("#career details,#cases details")];
    const onToggle = (e: Event) => {
      const d = e.currentTarget as HTMLDetailsElement;
      if (!d.open) return;
      const sum = d.querySelector("summary")!;
      const name = ((sum.querySelector("span") ?? sum).childNodes[0]?.textContent ?? "").trim() || sum.textContent!.trim();
      track(d.closest("#career") ? "abrir-rol" : "abrir-proyecto", { nombre: name.slice(0, 60) });
    };
    details.forEach((d) => d.addEventListener("toggle", onToggle));

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const h = a.href;
      if (h.includes("linkedin.com")) track("ver-linkedin");
      else if (h.includes("github.com")) track("ver-github", { repo: h.split("github.com/")[1] ?? "" });
      else if (h.includes("wa.me/")) track("abrir-whatsapp");
      else if (h.startsWith("mailto:") || h.includes("mail.google.com")) track("abrir-correo");
      else if (a.hasAttribute("download")) track("descargar-cv", { lugar: a.closest("#contact") ? "contacto" : "hero" });
      else if (a.hash === "#contact") track("nav-contactar");
    };

    addEventListener("pagehide", onHide);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      io.disconnect();
      removeEventListener("pagehide", onHide);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      details.forEach((d) => d.removeEventListener("toggle", onToggle));
    };
  }, []);
  return null;
}
