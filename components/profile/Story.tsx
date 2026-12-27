"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@/lib/profile/content/types";
import { art } from "@/lib/profile/art";
import { asset } from "@/lib/profile/asset";
import { useProfile } from "./ProfileProvider";
import { RawSvg } from "./Svg";

// Art for each hero slide, in slide order (0 = profile intro, 1–7 = roles).
const scenes: ({ kind: "svg"; key: string; cls: string } | { kind: "img"; src: string; cls: string; alt: string } | { kind: "opentic" })[] = [
  { kind: "svg", key: "lead", cls: "browser heroart leadart" },
  { kind: "img", src: "search-hero.jpg", cls: "browser heroart", alt: "" },
  { kind: "img", src: "meli-product.webp", cls: "browser historyart", alt: "Mercado Libre" },
  { kind: "img", src: "almundo.webp", cls: "browser historyart", alt: "Almundo" },
  { kind: "svg", key: "opheliaHero", cls: "browser historyart opheliaart" },
  { kind: "img", src: "simple.webp", cls: "browser historyart", alt: "Simple SA" },
  { kind: "img", src: "kidon.webp", cls: "browser historyart", alt: "Kidon SA" },
  { kind: "opentic" },
];

export default function Story({ t }: { t: Content["hero"] }) {
  const { slide, paused } = useProfile();
  const s = t.slides[slide];
  const copy = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Fade the slide text in each time the slide changes.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (paused || !copy.current) return;
    copy.current.querySelectorAll("#tag,#company,#job,#intro").forEach((el, i) =>
      el.animate([{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 310, delay: i * 28, fill: "backwards" }),
    );
  }, [slide, paused]);

  const button = slide === 0 ? t.explore : slide === 4 ? t.exploreOphelia : t.roleDetails;

  return (
    <section id="story">
      <div className="stage">
        <div className="dust" />
        <div className="copy" ref={copy}>
          <div className="portrait">
            <span className="pic">
              <img src={asset("portrait.webp")} alt="" />
              <span className="online" aria-hidden="true" />
            </span>
            <div>
              <p className="opento">
                <i aria-hidden="true" />
                {t.openTo}
              </p>
              <h1>
                John <em>Fonseca.</em>
              </h1>
              <span className="mono">
                {t.years} · {t.place} · <span style={{ whiteSpace: "nowrap" }}>{t.english}</span>
              </span>
            </div>
          </div>
          <div className="tag" id="tag">
            {s.period}
          </div>
          <h2 id="company">{s.company}</h2>
          <div id="job">{s.job}</div>
          <p id="intro">{s.summary}</p>
          <a className="btn" href={`#${s.target}`}>
            {button}
          </a>{" "}
          <a style={{ marginLeft: 10, fontSize: 14 }} href="#career">
            {t.allRoles}
          </a>{" "}
          <a className="cvlink" download={t.cvFile} href={asset(t.cvFile)}>
            {t.cv}
          </a>
        </div>
        <div id="showcase">
          {scenes.map((sc, i) => (
            <div key={i} className={`scene${i === slide ? " active" : ""}`} aria-hidden={i !== slide}>
              {sc.kind === "svg" && (
                <div className={sc.cls}>
                  <RawSvg src={art[sc.key]} />
                </div>
              )}
              {sc.kind === "img" && (
                <div className={sc.cls}>
                  <img alt={sc.alt} src={asset(sc.src)} />
                </div>
              )}
              {sc.kind === "opentic" && (
                <div className="browser diagramArt">
                  <img className="openticMark" src={asset("opentic.png")} alt="Opentic" />
                  <div>
                    <span>HTML + JavaScript</span>
                    <span>PHP / Django</span>
                    <span>MySQL / PostgreSQL</span>
                  </div>
                </div>
              )}
              <div className="metric">
                <small>{t.slides[i].metricLabel}</small>
                <strong>{t.slides[i].metric}</strong>
              </div>
            </div>
          ))}
          <div className="cue mono">
            <span id="counter">0{slide + 1} / 08</span>
            <i />
            {t.scroll}
          </div>
        </div>
        <div className="ribbon" aria-hidden="true">
          <div>
            {t.slides.map((r, i) => {
              const year = r.period.match(/[0-9]{4}/)?.[0];
              return (
                <span key={i} className={i === slide ? "lit" : undefined}>
                  <b>{r.ribbon}</b>
                  {year && <em> · {year}</em>}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
