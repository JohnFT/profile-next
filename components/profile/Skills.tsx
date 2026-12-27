"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Content } from "@/lib/profile/content/types";
import { skillAreas } from "@/lib/profile/skills";
import { skillIcons } from "@/lib/profile/skillIcons";
import { track } from "@/lib/profile/track";
import { RawSvg } from "./Svg";
import { Sweep } from "./Sections";

const clean = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "How I work" (scroll-pinned beats) followed by the searchable skills list. */
export default function Skills({ t, work, lang }: { t: Content["skills"]; work: Content["work"]; lang: "en" | "es" }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState(0);
  const [active, setActive] = useState(0);
  const stack = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const visible = useMemo(() => {
    const q = clean(query.trim());
    return skillAreas.map((a, i) =>
      a.skills.map((s) => {
        const terms = `${s.name} ${t.text?.[s.name]?.context ?? s.context} ${s.context} ${t.areas[i]} ${a.title}`;
        return clean(terms).includes(q) && (!area || area === i + 1);
      }),
    );
  }, [query, area, t]);
  const count = visible.flat().filter(Boolean).length;

  // Track which area is under the reading line and fade cards in as they enter.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = stack.current;
      if (!root) return;
      const box = root.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const domains = [...root.querySelectorAll<HTMLElement>(".domain:not([hidden])")];
      let current = domains[0];
      for (const d of domains) if (d.getBoundingClientRect().top <= innerHeight * 0.43) current = d;
      setActive(current ? Number(current.dataset.area) : -1);
      const paused = document.body.classList.contains("paused");
      root.querySelectorAll<HTMLElement>(".skillStream .skill:not([hidden])").forEach((card) => {
        const r = card.getBoundingClientRect();
        if (r.top > innerHeight + 100 || r.bottom < 0) return;
        card.style.setProperty("--show", String(paused ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.24)))));
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [visible]);

  // Filtering shrinks the list, so bring the list top back into view.
  const keepInView = () => {
    const top = stack.current?.getBoundingClientRect().top ?? 0;
    if (top < 50) scrollTo({ top: scrollY + top - 88, behavior: "instant" });
  };

  const onQuery = (v: string) => {
    keepInView();
    setQuery(v);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      if (v.trim().length > 1) track("buscar-skill", { texto: v.trim().toLowerCase().slice(0, 40) });
    }, 1200);
  };

  const years = (y: number) => `≈${y} ${lang === "es" ? (y === 1 ? "año" : "años") : y === 1 ? "yr" : "yrs"}`;

  return (
    <section className="block" id="skills" data-num="04">
      <Sweep />
      <div id="journey">
        <div className="pin">
          <div className="tag">{work.tag}</div>
          <h2>{work.title}</h2>
          <div className="beats">
            {work.beats.map((b) => (
              <div className="beat" key={b.step}>
                <div>
                  <small>{b.step}</small>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
                <div className="result">
                  <strong>{b.value}</strong>
                  {b.label}
                </div>
              </div>
            ))}
          </div>
          <div className="track">
            {work.beats.map((b) => (
              <i key={b.step} />
            ))}
          </div>
          <div className="trail">
            <span id="countwork" />
            <a href="#stack">{work.next}</a>
          </div>
        </div>
      </div>
      <div id="stack" ref={stack}>
        <div className="skillGuide">
          <div className="tag">{t.tag}</div>
          <h2>
            {t.title[0]} <em>{t.title[1]}</em>
          </h2>
          <div className="corestack">
            <small>{t.core}</small>
            <div>
              {t.coreChips.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => {
                    onQuery(c.query);
                    search.current?.scrollIntoView({ block: "center" });
                    track("core-skill", { skill: c.label });
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div className="nowArea">
            <span id="skillNum">{active >= 0 ? `0${active + 1} / 07` : ""}</span>
            <strong id="skillName">{active >= 0 ? t.areas[active] : t.noResults}</strong>
          </div>
          <div id="skillRail">
            {t.areas.map((a, i) => (
              <i key={a} className={i === active ? "on" : undefined} />
            ))}
          </div>
          <div className="finder">
            <input
              ref={search}
              id="skillsearch"
              type="search"
              aria-label={t.searchLabel}
              placeholder={t.search}
              value={query}
              onChange={(e) => onQuery(e.target.value)}
            />
            <select
              aria-label={t.areaLabel}
              id="area"
              value={area}
              onChange={(e) => {
                keepInView();
                setArea(Number(e.target.value));
                track("filtro-skill", { area: e.target.selectedOptions[0].text });
              }}
            >
              {[t.allAreas, ...t.areas].map((a, i) => (
                <option key={a} value={i}>
                  {a}
                </option>
              ))}
            </select>
          </div>
          <p id="found" aria-live="polite">
            {count ? `${count} ${t.found[count === 1 ? 0 : 1]}` : t.none}
          </p>
          <div className="key">{t.key}</div>
          <a href="#scene-certs">{t.skip}</a>
        </div>
        <div className="skillStream">
          {skillAreas.map((a, i) => (
            <section className="domain" id={`area${i}`} data-area={i} key={a.title} hidden={!visible[i].some(Boolean)}>
              <h3>
                <span>0{i + 1}</span> {t.areas[i]}
              </h3>
              <div className="matrix">
                {a.skills.map((s, j) => {
                  const tr = t.text?.[s.name];
                  return (
                    <div className={s.core ? "skill core" : "skill"} data-years={s.years} key={s.name} hidden={!visible[i][j]}>
                      <div className="skilltop">
                        <b>
                          {skillIcons[s.name] ? <RawSvg src={skillIcons[s.name]} /> : <i aria-hidden="true">✦</i>}
                          {s.name}
                        </b>
                        <div className="duration">
                          <strong>{years(s.years)}</strong>
                          <span>{s.estimate ? t.estimate : t.roleBased}</span>
                        </div>
                      </div>
                      <div className="meter" aria-hidden="true">
                        <i style={{ width: `${s.width}%` }} />
                      </div>
                      <small>{tr?.context ?? s.context}</small>
                      <p>{tr?.description ?? s.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
