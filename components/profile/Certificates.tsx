"use client";

import { useMemo, useRef, useState } from "react";
import type { Content } from "@/lib/profile/content/types";
import { certificates, type Certificate } from "@/lib/certificates";
import { featuredOrder } from "@/lib/profile/certOrder";
import { track } from "@/lib/profile/track";
import { Sweep } from "./Sections";

// Same order as the subject select (after "All subjects").
const categories = ["management", "backend", "frontend", "design", "english"] as const;
const rank = new Map(featuredOrder.map((k, i) => [k, i]));
const featured = [...certificates].sort((a, b) => (rank.get(a.key) ?? 1e4) - (rank.get(b.key) ?? 1e4));
const years = [...new Set(certificates.map((c) => c.date.slice(0, 4)))].sort().reverse();
const clean = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function Certificates({ t }: { t: Content["certs"] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(0);
  const [provider, setProvider] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState(0);
  const [limit, setLimit] = useState(6);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);

  const items = useMemo(() => {
    const q = clean(query.trim());
    const list = featured.filter(
      (c) =>
        (!provider || c.provider === provider) &&
        c.date.startsWith(year) &&
        (!cat || c.category === categories[cat - 1]) &&
        clean(`${c.title} ${c.provider} ${c.date}`).includes(q),
    );
    if (sort) list.sort((a, b) => (sort === 3 ? a.title.localeCompare(b.title) : sort === 1 ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
    return list;
  }, [query, cat, provider, year, sort]);

  const filter = (fn: () => void, id: string, value: string) => {
    fn();
    setLimit(6);
    track("filtro-certificados", { filtro: id, valor: value });
  };
  const label = (c: Certificate) => t.subjects[categories.indexOf(c.category as (typeof categories)[number]) + 1] ?? c.category;
  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const show = (i: number) => setIndex((i + items.length) % items.length);
  const current = items[index];
  const platzi = certificates.filter((c) => c.provider === "Platzi").length;

  return (
    <section className="block" id="certs" data-num="05">
      <Sweep />
      <div className="tag">{t.tag}</div>
      <h2>{t.title}</h2>
      <p className="lead">{t.lead}</p>
      <div className="counts">
        <span>
          <strong>{certificates.length}</strong> {t.countLabel}
        </span>
        <span>
          <strong>{platzi}</strong> Platzi
        </span>
        <span>
          <strong>{certificates.length - platzi}</strong> Udemy
        </span>
      </div>
      <div className="finder">
        <input
          id="query"
          type="search"
          placeholder={t.search}
          aria-label={t.searchLabel}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(6);
          }}
        />
        <select id="category" aria-label={t.subjectLabel} value={cat} onChange={(e) => filter(() => setCat(Number(e.target.value)), "category", e.target.selectedOptions[0].text)}>
          {t.subjects.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
        <select id="provider" aria-label={t.platformLabel} value={provider} onChange={(e) => filter(() => setProvider(e.target.value), "provider", e.target.value)}>
          <option value="">{t.allPlatforms}</option>
          <option>Platzi</option>
          <option>Udemy</option>
        </select>
        <select id="year" aria-label={t.yearLabel} value={year} onChange={(e) => filter(() => setYear(e.target.value), "year", e.target.value)}>
          <option value="">{t.allYears}</option>
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <select id="sort" aria-label={t.sortLabel} value={sort} onChange={(e) => filter(() => setSort(Number(e.target.value)), "sort", e.target.selectedOptions[0].text)}>
          {t.sorts.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="match">
        <span id="total" aria-live="polite">
          {items.length ? t.matching.replace("{shown}", String(Math.min(limit, items.length))).replace("{total}", String(items.length)) : t.none}
        </span>
        <button
          id="reset"
          onClick={() => {
            setQuery("");
            setCat(0);
            setProvider("");
            setYear("");
            setSort(0);
            setLimit(6);
          }}
        >
          {t.clear}
        </button>
      </div>
      <div id="grid">
        {items.slice(0, limit).map((c, i) => (
          <button key={c.key} onClick={() => open(i)}>
            <img src={c.image} alt="" loading="lazy" />
            <strong>{c.title}</strong>
            <small>
              {c.provider} · {c.date.slice(0, 4)} · {label(c)}
            </small>
          </button>
        ))}
      </div>
      <button
        id="more"
        hidden={items.length <= limit}
        onClick={() => {
          setLimit((l) => l + 12);
          track("ver-mas-certificados");
        }}
      >
        {t.more}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="dtitle"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") show(index + 1);
          if (e.key === "ArrowLeft") show(index - 1);
        }}
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
        }}
      >
        <div>
          <small id="pos">{current ? `${index + 1} / ${items.length}` : ""}</small>
          <button id="exit" aria-label={t.close} onClick={() => dialog.current?.close()}>
            ✕
          </button>
        </div>
        {current && <img id="dimg" src={current.image} alt={current.title} />}
        <h3 id="dtitle">{current?.title}</h3>
        <small id="meta">{current ? `${current.provider} · ${current.date}` : ""}</small>
        <div>
          <button id="prev" aria-label={t.prev} disabled={items.length < 2} onClick={() => show(index - 1)}>
            ←
          </button>
          <a id="verify" target="_blank" rel="noopener" href={current?.url}>
            {t.verify}
          </a>
          <button id="next" aria-label={t.next} disabled={items.length < 2} onClick={() => show(index + 1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}
