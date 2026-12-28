import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getContent } from "@/lib/profile/content";
import { art } from "@/lib/profile/art";
import { asset } from "@/lib/profile/asset";
import ProfileProvider from "@/components/profile/ProfileProvider";
import Nav from "@/components/profile/Nav";
import Story from "@/components/profile/Story";
import { Impact, Career, Chapter, Cases, Apps, Footer } from "@/components/profile/Sections";
import Skills from "@/components/profile/Skills";
import Certificates from "@/components/profile/Certificates";
import Contact, { EMAIL } from "@/components/profile/Contact";
import Analytics from "@/components/profile/Analytics";
import { RawSvg } from "@/components/profile/Svg";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getContent(lang);
  const other = lang === "en" ? "es" : "en";

  return (
    <ProfileProvider skillSteps={t.skillSteps} counterLabel={t.work.counter}>
      <Nav t={t.nav} otherLang={{ href: `../${other}/`, code: other }} />
      <div id="sky" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <main>
        <Story t={t.hero} />
        <Impact t={t.impact} />
        <Career t={t.career} />
        <Chapter id="scene-cases" t={t.chapters.cases}>
          <img className="back" src={asset("meli-search.webp")} alt={t.casesChapterAlt.back} />
          <img className="front" src={asset("meli-product.webp")} alt={t.casesChapterAlt.front} />
        </Chapter>
        <Cases t={t.cases} />
        <Chapter id="scene-apps" t={t.chapters.apps} framesClass="ideaflow">
          <div className="back board" role="img" aria-label={t.appsChapter.boardLabel}>
            <div className="note">
              <small>{t.appsChapter.idea}</small>
              <p>{t.appsChapter.ideaText}</p>
            </div>
            <RawSvg src={art.ideaArrow} />
            <div className="sketch">
              <RawSvg src={art.ideaSketch} />
              <small>{t.appsChapter.sketch}</small>
            </div>
          </div>
          <figure className="front app">
            <div className="phone">
              <img src={asset("myrancho.webp")} alt={t.appsChapter.appAlt} />
            </div>
            <figcaption>
              <small>{t.appsChapter.app}</small> {t.appsChapter.appCaption}
            </figcaption>
          </figure>
        </Chapter>
        <Apps t={t.apps} />
        <Chapter id="scene-skills" t={t.chapters.skills} framesClass="blueprints">
          <RawSvg src={art.blueprint1} />
          <RawSvg src={art.blueprint2} />
          <RawSvg src={art.blueprint3} />
        </Chapter>
        <Skills t={t.skills} work={t.work} lang={lang} />
        <Chapter id="scene-certs" t={t.chapters.certs} framesClass="study">
          <img className="back" src={asset("study.jpg")} alt={t.study.backAlt} />
          <img className="front" src={asset("architecture.webp")} alt={t.study.frontAlt} />
        </Chapter>
        <Certificates t={t.certs} />
      </main>
      <Contact t={t.contact} cvFile={t.hero.cvFile} />
      <Footer email={EMAIL} subject={t.contact.direct.subject} />
      <Analytics />
    </ProfileProvider>
  );
}
