import type { Locale } from "@/lib/i18n";
import type { Content } from "./types";
import { en } from "./en";
import { es } from "./es";

const content: Record<Locale, Content> = { en, es };
export const getContent = (locale: Locale) => content[locale];
