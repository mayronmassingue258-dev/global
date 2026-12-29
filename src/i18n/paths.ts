import type { Locale } from "./config";

/** Português usa o caminho sem prefixo; inglês usa /en. Links externos e âncoras ficam como estão. */
export function stripLocale(path: string): string {
  return path.replace(/^\/en(?=$|[\/?#])/, "") || "/";
}

export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = stripLocale(path);
  // "/en//site.com" sem o prefixo viraria "//site.com" (outro site): nunca devolver isso.
  if (/^\/[\/\\]/.test(bare)) return locale === "en" ? "/en" : "/";
  if (locale !== "en") return bare;
  return /^\/($|[?#])/.test(bare) ? `/en${bare.slice(1)}` : `/en${bare}`;
}

export function alternates(path: string, locale: Locale) {
  return {
    canonical: localizePath(path, locale),
    languages: { "pt-BR": path, en: localizePath(path, "en"), "x-default": path }
  };
}
