import type { Content } from "@/lib/profile/content/types";
import { asset } from "@/lib/profile/asset";
import { Sweep } from "./Sections";

export const EMAIL = "johnafonseca@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/john-alexander-fonseca/";
/** International format, digits only, as wa.me expects. */
const WHATSAPP = "573115193951";

export default function Contact({ t, cvFile }: { t: Content["contact"]; cvFile: string }) {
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
        <div className="cdirect">
          <h3>{t.direct.title}</h3>
          <p>{t.direct.text}</p>
          <a className="wa" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.direct.greeting)}`} target="_blank" rel="noopener">
            {t.direct.whatsapp}
          </a>
          <a className="mail" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.direct.subject)}`}>
            {t.direct.email}
          </a>
        </div>
      </div>
    </section>
  );
}
