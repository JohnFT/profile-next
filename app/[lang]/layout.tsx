import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Script from "next/script";
import "../profile.css";
import { locales, isLocale, defaultLocale } from "@/lib/i18n";
import { getContent } from "@/lib/profile/content";

const SITE_ORIGIN = "https://johnft.github.io";
const OG_IMAGE = "og-john-fonseca.png";

const space = localFont({ src: "../fonts/space.woff2", variable: "--font-space", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const t = getContent(locale).meta;
  return {
    // Absolute base so link previews (LinkedIn, WhatsApp…) resolve the share image under the Pages base path.
    metadataBase: new URL(`${SITE_ORIGIN}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`),
    title: t.title,
    description: t.description,
    alternates: { canonical: `${locale}/`, languages: { en: "en/", es: "es/" } },
    openGraph: {
      type: "profile",
      url: `${locale}/`,
      title: t.title,
      description: t.ogDescription,
      locale: locale === "es" ? "es_CO" : "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: t.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.ogDescription, images: [OG_IMAGE] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={space.variable}>
      <body>{children}</body>
      {/* Umami analytics: cookieless, so no consent banner. data-domains keeps local dev visits out of the stats. */}
      <Script
        src="https://cloud.umami.is/script.js"
        data-website-id="92d9a4ed-13b5-4795-adde-b5107d9e3677"
        data-domains="johnft.github.io"
      />
    </html>
  );
}
