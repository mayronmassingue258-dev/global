import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, isProtectedPath, loginUrl } from "@/lib/auth/routes";
import { stripLocale } from "@/i18n/paths";

/**
 * 1) Idioma pela URL: /en/... serve a mesma rota em inglês; sem prefixo é português.
 * 2) Áreas privadas: sem cookie de sessão, vai para o login (a sessão é validada de verdade pelo backend).
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const english = /^\/en(\/|$)/.test(pathname);
  const path = stripLocale(pathname);
  const to = (target: string) => NextResponse.redirect(new URL(target, request.url));

  if (!english && request.method === "GET" && request.cookies.get("gs_locale")?.value === "en") {
    return to(`/en${path === "/" ? "" : path}${search}`);
  }
  const mock = process.env.NEXT_PUBLIC_DATA_MODE === "mock";
  if (!mock && isProtectedPath(path) && !request.cookies.has(SESSION_COOKIE)) return to(loginUrl(`${pathname}${search}`));

  const headers = new Headers(request.headers);
  headers.set("x-gs-locale", english ? "en" : "pt");
  if (!english) return NextResponse.next({ request: { headers } });

  const url = request.nextUrl.clone();
  url.pathname = path;
  const response = NextResponse.rewrite(url, { request: { headers } });
  response.cookies.set("gs_locale", "en", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}

export const config = { matcher: ["/((?!_next|api|apple-icon|opengraph-image|twitter-image|.*\\.(?:ico|png|jpe?g|svg|webp|avif|gif|woff2?|css|js|map|txt|xml|webmanifest|pdf)$).*)"] };
