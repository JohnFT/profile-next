import type { Content } from "@/lib/profile/content/types";
import { asset } from "@/lib/profile/asset";
import EmailButton from "./EmailButton";
import EmailLink from "./EmailLink";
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
              <EmailLink email={EMAIL} subject={t.direct.subject}>
                {EMAIL}
              </EmailLink>
            </li>
            <li>
              <span>{t.rows.linkedin}</span>
              <a href={LINKEDIN} target="_blank" rel="noopener">
                john-alexander-fonseca ↗&#xFE0E;
              </a>
            </li>
            <li>
              <span>{t.rows.github}</span>
              <a href="https://github.com/JohnFT" target="_blank" rel="noopener">
                JohnFT ↗&#xFE0E;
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
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t.direct.whatsapp}
          </a>
          <EmailButton
            email={EMAIL}
            subject={t.direct.subject}
            t={{ label: t.direct.email, copied: t.direct.copied, address: t.direct.address, app: t.direct.app }}
          />
        </div>
      </div>
    </section>
  );
}
