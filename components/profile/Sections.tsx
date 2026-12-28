// Server-rendered sections of the profile page. The scroll animations live in ProfileProvider.
import type { Content, Chapter as ChapterText, Case } from "@/lib/profile/content/types";
import { art } from "@/lib/profile/art";
import { asset } from "@/lib/profile/asset";
import { Fragment } from "react";
import EmailLink from "./EmailLink";
import { RawSvg } from "./Svg";

const Svg = ({ k }: { k: string }) => <RawSvg src={art[k]} />;
/** Decorative light sweep each section plays when it enters (see profile.css .v2sweep). */
export const Sweep = () => <i className="v2sweep" aria-hidden="true" />;

export function Impact({ t }: { t: Content["impact"] }) {
  return (
    <section id="impact" aria-label={t.label}>
      <Sweep />
      <div className="imphead">
        <b>{t.label}</b>
        <span>{t.scope}</span>
      </div>
      <div className="imp">
        {t.items.map((it, i) => (
          <article key={it.label}>
            <div className="ctx">
              {it.context}
              <i>0{i + 1}</i>
            </div>
            <div className="val">
              {it.before && <s>{it.before}</s>}
              <strong>
                {it.value}
                {it.unit && <small>{it.unit}</small>}
              </strong>
            </div>
            <p className="lbl">{it.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Career({ t }: { t: Content["career"] }) {
  const stepArt = ["stepInterfaces", "stepArchitecture", "stepTeams"];
  return (
    <section className="block" id="career" data-num="01">
      <Sweep />
      <div className="tag">{t.tag}</div>
      <h2>{t.title}</h2>
      <p className="lead">{t.lead}</p>
      <div className="careerpath" role="img" aria-label={t.pathLabel}>
        {t.steps.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && <Svg k="careerArrow" />}
            <div className="cstep" style={{ ["--d" as string]: i }}>
              <div className="cart">
                <Svg k={stepArt[i]} />
              </div>
              <small>{s.label}</small>
              <strong>{s.companies}</strong>
              <span>{s.meta}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div className="timeline">
        {t.roles.map((r, i) => (
          <details key={r.id} id={r.id} open={i === 0}>
            <summary>
              <img className="logo" alt={r.company} src={asset(r.logo)} />
              <span>
                {r.company}
                <small>{r.title}</small>
              </span>
              <b>{r.period}</b>
            </summary>
            <p>{r.intro}</p>
            <div className={r.columns ? `leadership rolecards c${r.columns}` : "leadership"}>
              {r.cards.map((c) => (
                <div key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
            {r.stack && (
              <p className="rolestack">
                {r.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </p>
            )}
            {r.decision && (
              <div className="decision">
                <small>{r.decision.label}</small>
                <h3>{r.decision.title}</h3>
                <p>{r.decision.text}</p>
                <ul>
                  {r.decision.results.map((x) => (
                    <li key={x.label}>
                      <b>{x.value}</b> {x.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}

export function Chapter({ id, t, children, framesClass }: { id: string; t: ChapterText; children: React.ReactNode; framesClass?: string }) {
  return (
    <section className="chapter" id={id}>
      <Sweep />
      <div className="frame">
        <div className="number">{t.number}</div>
        <div className="voice">
          <div className="tag">{t.tag}</div>
          <h2>
            {t.title[0]}
            <br />
            <em>{t.title[1]}</em>
          </h2>
          <p>{t.text}</p>
          <a href={t.jump.href} className="jump">
            {t.jump.label}
          </a>
        </div>
        <div className={framesClass ? `frames ${framesClass}` : "frames"}>{children}</div>
        <div className="line" />
      </div>
    </section>
  );
}

function CaseItem({ c, release }: { c: Case; release: Content["cases"]["release"] }) {
  return (
    <details open={c.open}>
      <summary>
        <span className="mono">{c.num}</span>
        {c.title}
        <b>{c.badge}</b>
      </summary>
      <p className="mono">{c.meta}</p>
      {c.art === "release" ? (
        <div className="relflow">
          <Svg k="releaseDesktop" />
          <Svg k="releaseMobile" />
          <ul className="relres">
            {release.results.map((x) => (
              <li key={x.label}>
                <b>{x.value}</b> {x.label}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        c.art && (
          <figure className="caseart">
            <Svg k={c.art} />
          </figure>
        )
      )}
      <p>{c.text}</p>
      {c.screen && <img className="screen" alt={c.screen.alt} src={asset(c.screen.src)} />}
    </details>
  );
}

export function Cases({ t }: { t: Content["cases"] }) {
  return (
    <section className="block" id="cases" data-num="02">
      <Sweep />
      <div className="tag">{t.tag}</div>
      <h2>{t.title}</h2>
      <p className="lead">{t.lead}</p>
      {t.groups.map((g) => (
        <Fragment key={g.company}>
          <h3 id={g.id}>{g.company}</h3>
          {g.ophelia && (
            <div className="bpfeature">
              <div className="tag">{t.ophelia.tag}</div>
              <h4>{t.ophelia.title}</h4>
              <p>{t.ophelia.text}</p>
              <figure className="ophcase">
                <Svg k="opheliaBig" />
                <figcaption>{t.ophelia.caption}</figcaption>
              </figure>
              <p className="bpnote">
                {t.ophelia.note}{" "}
                <a href="https://www.digitalware.com.co/software-bpm/" target="_blank" rel="noopener">
                  {t.ophelia.link}
                </a>
              </p>
            </div>
          )}
          {g.cases.map((c) => (
            <CaseItem key={c.title} c={c} release={t.release} />
          ))}
        </Fragment>
      ))}
    </section>
  );
}

export function Apps({ t }: { t: Content["apps"] }) {
  const priv = <span className="priv">{t.privateRepo}</span>;
  return (
    <section className="block" id="apps" data-num="03">
      <Sweep />
      <div className="tag">{t.tag}</div>
      <h2>{t.title}</h2>
      <p className="lead">{t.lead}</p>
      <div className="grid">
        {t.cards.map((p) => (
          <article key={p.title}>
            {p.image && <img className="shot" alt={p.imageAlt ?? p.title} src={asset(p.image)} />}
            <h3>
              {p.title}
              {p.status && <small>{p.status}</small>}
            </h3>
            <p>{p.text}</p>
            <p className="mono">{p.stack}</p>
            {priv}
          </article>
        ))}
      </div>
      {t.featured.map((f) => (
        <div key={f.title} className={f.showcase ? "featrepo pdshow" : "featrepo"}>
          <div className="frtext">
            <small>{f.label}</small>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <ul>
              {f.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mono">{f.stack}</p>
            {f.links.map((l, i) => (
              <Fragment key={l.href}>
                {i > 0 && " "}
                <a className="frlink" href={l.href} target="_blank" rel="noopener" data-umami-event={l.event}>
                  {l.label}
                </a>
              </Fragment>
            ))}
          </div>
          <div className="frart">
            {f.image ? <img src={asset(f.image.src)} alt={f.image.alt} loading="lazy" /> : f.art && <Svg k={f.art} />}
          </div>
        </div>
      ))}
      <div className="grid three">
        {t.small.map((p) => (
          <article key={p.title}>
            <h3>
              {p.title}
              {p.status && <small>{p.status}</small>}
            </h3>
            <p>{p.text}</p>
            <p className="mono">{p.stack}</p>
            {priv}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Footer({ email, subject }: { email: string; subject: string }) {
  return (
    <footer>
      <a href="#story">↑ John Fonseca</a>
      <span>Bogotá, CO</span>
      <EmailLink email={email} subject={subject}>
        Email ↗&#xFE0E;
      </EmailLink>
    </footer>
  );
}
