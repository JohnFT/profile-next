"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/** Where the reader is: the hero slide (0–7) and the section shown in the nav. */
type Where = { index: number; how: boolean };
type ProfileState = { slide: number; where: Where; paused: boolean; togglePaused: () => void };

const ProfileContext = createContext<ProfileState>({ slide: 0, where: { index: 0, how: false }, paused: false, togglePaused: () => {} });
export const useProfile = () => useContext(ProfileContext);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => {
  v = clamp(v);
  return v * v * (3 - 2 * v);
};

/**
 * Scroll engine for the whole page: hero slide progress, chapter parallax, the "How I work" beats,
 * the "Behind the screen" steps, block reveals and the background sky. It writes styles straight to the
 * DOM on each animation frame (no React re-render per frame); React state only changes when the slide or
 * the current section changes.
 */
export default function ProfileProvider({ children, skillSteps, counterLabel }: { children: ReactNode; skillSteps: { tag: string; text: string }[]; counterLabel: string }) {
  const [slide, setSlide] = useState(0);
  const [where, setWhere] = useState<Where>({ index: 0, how: false });
  // Start paused for people who ask the system for reduced motion.
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pausedRef = useRef(paused);
  const refreshRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    document.body.classList.toggle("paused", paused);
    refreshRef.current();
  }, [paused]);

  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(q: string) => document.querySelector(q) as T | null;
    const all = <T extends Element = HTMLElement>(q: string) => [...document.querySelectorAll(q)] as T[];
    const story = $("#story"), stage = $(".stage"), nav = $("nav"), journey = $("#journey"), contact = $("#contact"), pin = $(".pin");
    if (!story || !stage || !nav || !journey || !contact || !pin) return;
    const chapters = all(".block"), films = all(".chapter"), sky = all("#sky i"), beats = all(".beat"), bars = all(".track i");
    let lastSlide = -1, lastWhere = "", px = 0, py = 0, waiting = false;

    function cinema(H: number, a: number) {
      const box = journey!.getBoundingClientRect();
      if (box.top < H && box.bottom > 0) {
        const progress = clamp(-box.top / Math.max(1, box.height - pin!.offsetHeight)) * beats.length;
        const current = Math.min(beats.length - 1, Math.floor(progress)), f = progress - current;
        const enter = current ? 1 - ease(f / 0.22) : 0, leave = current === beats.length - 1 ? 0 : ease((f - 0.78) / 0.22);
        const count = $("#countwork");
        if (count) count.textContent = `0${current + 1} / 07　·　${counterLabel}`;
        beats.forEach((beat, i) => {
          beat.style.visibility = i === current ? "visible" : "hidden";
          beat.setAttribute("aria-hidden", String(i !== current));
          bars[i]?.style.setProperty("--part", 100 * clamp(progress - i) + "%");
          if (i !== current) return;
          beat.style.opacity = String(1 - a * (enter + leave) * 0.86);
          (beat.firstElementChild as HTMLElement).style.transform = `translateY(${a * (enter - leave) * 38}px)`;
          (beat.lastElementChild as HTMLElement).style.transform = `translateY(${a * (enter - leave) * 66}px) scale(${1 - a * (enter + leave) * 0.07})`;
        });
      }
      const z = (scrollY / H) * a;
      if (sky.length === 3) {
        sky[0].style.transform = `translate(${Math.cos(z * 0.94) * 32 + px * 9 * a}vw,${Math.sin(z) * 23 + py * 9 * a}vh)`;
        sky[1].style.transform = `translate(${Math.cos(z * 0.68) * 29}vw,${Math.sin(z * 0.66) * 21}vh) rotate(${z * 9}deg) skew(${Math.sin(z * 0.7) * 24}deg)`;
        sky[2].style.transform = `translate(${px * 24 * a}px,${(-scrollY * 0.23 * a) % 48}px)`;
      }
      films.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > H) return;
        const q = -r.top / H, out = ease((q - 0.75) / 0.6) * a;
        const number = el.querySelector<HTMLElement>(".number");
        if (el.id === "scene-skills") {
          const frame = el.querySelector<HTMLElement>(".frame")!;
          const progress = clamp(-r.top / (r.height - frame.offsetHeight)), step = Math.min(2, Math.floor(progress * 3));
          const text = el.querySelector<HTMLElement>(".voice p")!, tag = el.querySelector<HTMLElement>(".tag")!;
          if (el.dataset.current !== String(step)) {
            el.dataset.current = String(step);
            tag.textContent = skillSteps[step].tag;
            text.textContent = skillSteps[step].text;
          }
          const f = progress * 3 - step, fade = a * Math.max(step ? 1 - ease(f / 0.19) : 0, step < 2 ? ease((f - 0.81) / 0.19) : 0);
          el.style.setProperty("--read", 100 * progress + "%");
          el.style.setProperty("--phase", String(-progress * 680 * a));
          if (number) number.style.transform = `translateY(${-progress * 18 * a}vh)`;
          text.style.opacity = tag.style.opacity = String(1 - 0.7 * fade);
          el.querySelectorAll<SVGElement>(".diagram").forEach((svg, n) => {
            svg.style.visibility = n === step ? "visible" : "hidden";
            svg.setAttribute("aria-hidden", String(n !== step));
            svg.style.opacity = String(1 - 0.85 * fade);
            svg.style.transform = `perspective(1100px) translateY(${(0.5 - f) * 12 * a}%) rotateY(${(0.5 - f) * 14 * a}deg) scale(${1 - fade * 0.09})`;
          });
          return;
        }
        el.style.setProperty("--read", 100 * clamp(q / 0.95) + "%");
        if (number) number.style.transform = `translateY(${-q * 23 * a}vh)`;
        el.querySelectorAll<HTMLElement>(".voice>*").forEach((e, i) => {
          const v = a * (1 - ease((q + 0.55 - i * 0.13) / 0.55));
          e.style.opacity = String(1 - v);
          e.style.transform = `translate(${-v * 48}px,${v * 72 - out * 85}px)`;
        });
        const first = a * (1 - ease((q + 0.54) / 0.85)), second = a * (1 - ease((q + 0.18) / 0.85));
        const back = el.querySelector<HTMLElement>(".back"), front = el.querySelector<HTMLElement>(".front");
        if (back) {
          back.style.transform = `translate(${first * 65}%,${(0.4 - q) * 14 * a - out * 18}%) rotateY(${-13 + first * 28}deg) rotate(-4deg)`;
          back.style.opacity = String(1 - first);
        }
        if (front) {
          front.style.transform = `translate(${second * 82}%,${second * 60 + q * 9 * a - out * 44}%) rotate(${5 + second * 9}deg)`;
          front.style.opacity = String(1 - second);
        }
      });
      all(".block:not(#skills) h2,.block .lead,.block article,.block .panel,.block details").forEach((e) => {
        const r = e.getBoundingClientRect();
        if (!a) {
          e.style.opacity = "1";
          e.style.transform = "none";
          return;
        }
        if (r.bottom < 0 || r.top > H + 100) return;
        const v = a * (1 - ease((H - r.top) / Math.min(190, H * 0.26)));
        e.style.opacity = String(1 - v * 0.88);
        e.style.transform = `translateY(${v * 27}px)`;
      });
    }

    function update() {
      waiting = false;
      const H = innerHeight, a = pausedRef.current ? 0 : 1;
      const p = clamp(scrollY / Math.max(1, story!.offsetHeight - stage!.offsetHeight)), k = Math.min(7, Math.floor(p * 8));
      if (k !== lastSlide) {
        lastSlide = k;
        setSlide(k);
      }
      const offset = (p * 8 - k - 0.5) * a;
      const dust = $(".dust"), browser = $(".active.scene .browser"), metric = $(".active.scene .metric");
      if (dust) dust.style.translate = `${px * 25 * a}px ${(-p * 155 + py * 20) * a}px`;
      if (browser) {
        browser.style.translate = `${px * 20 * a}px ${-offset * 70 + py * a * 12}px`;
        browser.style.transform = `perspective(1000px) rotateY(${-offset * 16 + px * a * 5}deg) scale(${1.01 + offset * 0.09})`;
      }
      if (metric) metric.style.translate = `${-px * 29 * a}px ${offset * 60 - py * 22 * a}px`;
      nav!.style.setProperty("--progress", (100 * scrollY) / (document.documentElement.scrollHeight - H) + "%");
      cinema(H, a);

      let current = -1;
      chapters.forEach((c, i) => {
        const y = c.getBoundingClientRect().top;
        const prev = c.previousElementSibling as HTMLElement | null;
        const ref = !prev || ["story", "impact"].includes(prev.id) ? c : prev;
        if (ref.getBoundingClientRect().top < H * 0.45) current = i;
        c.style.setProperty("--drift", Math.max(-130, Math.min(200, (H * 0.35 - y) * 0.25)) * a + "px");
      });
      const jb = journey!.getBoundingClientRect(), cb = contact!.getBoundingClientRect();
      const next: Where = cb.top < H * 0.45 ? { index: 6, how: false } : { index: current + 1, how: jb.top < H * 0.45 && jb.bottom > H * 0.45 };
      const key = next.index + "," + next.how;
      if (key !== lastWhere) {
        lastWhere = key;
        setWhere(next);
      }
      $(".cue")?.style.setProperty("--fill", Math.round(100 * p) + "%");
      all(".shot,.screen,.block:not(#skills) h2,.lead,.grid article").forEach((e) => {
        const r = e.getBoundingClientRect(), d = Math.max(-1, Math.min(1, (r.top + r.height * 0.5 - H * 0.5) / H));
        const strength = e.matches("article") ? 8 : e.matches("img") ? 32 : 13;
        e.style.translate = `0 ${-d * strength * a}px`;
      });
    }

    const refresh = () => {
      if (!waiting) {
        waiting = true;
        requestAnimationFrame(update);
      }
    };
    refreshRef.current = refresh;
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
      refresh();
    };
    // Deep links to a role (#role0 … #role5, #senior) open it.
    const openRole = () => {
      if (/^#(role[0-5]|senior)$/.test(location.hash)) {
        const d = document.querySelector<HTMLDetailsElement>(location.hash);
        if (d) {
          d.open = true;
          requestAnimationFrame(() => d.scrollIntoView());
        }
      }
    };
    addEventListener("scroll", refresh, { passive: true });
    addEventListener("resize", refresh);
    addEventListener("pointermove", onPointer);
    addEventListener("hashchange", openRole);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    openRole();
    refresh();
    return () => {
      removeEventListener("scroll", refresh);
      removeEventListener("resize", refresh);
      removeEventListener("pointermove", onPointer);
      removeEventListener("hashchange", openRole);
      ro.disconnect();
    };
  }, [skillSteps, counterLabel]);

  return (
    <ProfileContext.Provider value={{ slide, where, paused, togglePaused: () => setPaused((v) => !v) }}>{children}</ProfileContext.Provider>
  );
}
