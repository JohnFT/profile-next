// Shape of every visible text on the profile page. One object per language (en.ts, es.ts).

export type Slide = {
  company: string;
  job: string;
  period: string;
  summary: string;
  /** Short label + value shown in the metric card over the slide art. */
  metricLabel: string;
  metric: string;
  /** Anchor the main button jumps to (role id in the timeline). */
  target: string;
  /** Ribbon label under the hero. */
  ribbon: string;
};

export type RoleCard = { title: string; text: string };

export type Role = {
  id: string;
  company: string;
  title: string;
  period: string;
  logo: string;
  intro: string;
  cards: RoleCard[];
  /** Render the cards as a 2 or 3 column grid (rolecards); leadership roles use the plain layout. */
  columns?: 2 | 3;
  stack?: string[];
  decision?: { label: string; title: string; text: string; results: { value: string; label: string }[] };
};

export type Case = {
  num: string;
  title: string;
  badge: string;
  meta: string;
  /** Key in lib/profile/art.ts, or "release" for the release pipeline diagram. */
  art?: string;
  text: string;
  screen?: { src: string; alt: string };
  open?: boolean;
};

export type CaseGroup = { company: string; id?: string; cases: Case[]; ophelia?: boolean };

export type Project = { title: string; status?: string; text: string; stack: string; image?: string; imageAlt?: string };

export type FeaturedRepo = {
  label: string;
  title: string;
  text: string;
  points: string[];
  stack: string;
  links: { href: string; label: string; event?: string }[];
  image?: { src: string; alt: string };
  art?: string;
  showcase?: boolean;
};

export type Chapter = {
  number: string;
  tag: string;
  title: [string, string];
  text: string;
  jump: { href: string; label: string };
};

export type Content = {
  lang: "en" | "es";
  meta: { title: string; description: string; ogDescription: string; ogAlt: string };
  nav: {
    labels: string[];
    howIWork: string;
    contact: string;
    contactCta: string;
    pause: string;
    play: string;
    menu: string;
    switchLang: string;
  };
  hero: {
    /** Availability pill above the name. */
    openTo: string;
    years: string;
    place: string;
    english: string;
    explore: string;
    exploreOphelia: string;
    roleDetails: string;
    allRoles: string;
    cv: string;
    cvFile: string;
    scroll: string;
    slides: Slide[];
    leadMetricLabel: string;
  };
  impact: {
    label: string;
    /** Small heading over the cards, e.g. "Mercado Libre · 2024 – 2026". */
    scope: string;
    /** "before" is shown small and muted next to the result. */
    items: { context: string; before?: string; value: string; unit?: string; label: string }[];
  };
  career: {
    tag: string;
    title: string;
    lead: string;
    pathLabel: string;
    steps: { label: string; companies: string; meta: string }[];
    roles: Role[];
  };
  chapters: { cases: Chapter; apps: Chapter; skills: Chapter; certs: Chapter };
  /** The "Behind the screen" chapter changes its text in three steps while it scrolls. */
  skillSteps: { tag: string; text: string }[];
  appsChapter: { idea: string; ideaText: string; sketch: string; app: string; appCaption: string; boardLabel: string; appAlt: string };
  study: { backAlt: string; frontAlt: string };
  casesChapterAlt: { back: string; front: string };
  cases: {
    tag: string;
    title: string;
    lead: string;
    groups: CaseGroup[];
    ophelia: { tag: string; title: string; text: string; caption: string; note: string; link: string };
    release: { results: { value: string; label: string }[] };
  };
  apps: {
    tag: string;
    title: string;
    lead: string;
    privateRepo: string;
    cards: Project[];
    featured: FeaturedRepo[];
    small: Project[];
  };
  work: {
    tag: string;
    title: string;
    beats: { step: string; title: string; text: string; value: string; label: string }[];
    counter: string;
    next: string;
  };
  skills: {
    tag: string;
    title: [string, string];
    core: string;
    coreChips: { label: string; query: string }[];
    search: string;
    searchLabel: string;
    areaLabel: string;
    allAreas: string;
    areas: string[];
    key: string;
    skip: string;
    /** Singular and plural label after the skill count. */
    found: [string, string];
    none: string;
    noResults: string;
    roleBased: string;
    estimate: string;
    yrs: string;
    /** Translations by skill name (Spanish only). */
    text?: Record<string, { context?: string; description?: string }>;
  };
  certs: {
    tag: string;
    title: string;
    lead: string;
    countLabel: string;
    search: string;
    searchLabel: string;
    subjectLabel: string;
    subjects: string[];
    platformLabel: string;
    allPlatforms: string;
    yearLabel: string;
    allYears: string;
    sortLabel: string;
    sorts: string[];
    /** "{shown}" and "{total}" are replaced. */
    matching: string;
    none: string;
    clear: string;
    more: string;
    verify: string;
    close: string;
    prev: string;
    next: string;
  };
  contact: {
    tag: string;
    title: [string, string];
    text: string;
    openTo: string;
    openToText: string;
    rows: { email: string; linkedin: string; github: string; cv: string; cvLink: string; english: string; englishValue: string; based: string; basedValue: string };
    direct: { title: string; text: string; whatsapp: string; email: string; greeting: string; subject: string; copied: string; address: string; app: string };
  };
};
