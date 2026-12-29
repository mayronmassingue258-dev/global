import { describe, expect, it } from "vitest";
import { localizePath } from "@/i18n/paths";
import { loginUrl } from "@/lib/auth/routes";
import { canonicalCountry } from "./countries";

describe("idioma e país", () => {
  it("reconhece países em inglês", () => {
    expect(canonicalCountry("UK")).toBe("Reino Unido");
    expect(canonicalCountry("germany")).toBe("Alemanha");
  });
  it("mantém o idioma, também no login", () => {
    expect(localizePath("/en/profile", "pt")).toBe("/profile");
    expect(localizePath("/?q=a", "en")).toBe("/en?q=a");
    expect(loginUrl("/en/profile")).toBe("/en/login?next=%2Fen%2Fprofile");
  });
});

describe("segurança: destino depois do login", () => {
  it("nunca devolve um endereço de outro site, mesmo escondido atrás de /en", async () => {
    const { safeNextPath } = await import("@/lib/auth/routes");
    for (const next of ["/en//evil.com", "/en/\\evil.com", "//evil.com", "https://evil.com"]) {
      for (const locale of ["pt", "en"] as const) {
        const target = safeNextPath(localizePath(safeNextPath(next), locale));
        expect(target, `${next} (${locale})`).toMatch(/^\/(?![\/\\])/);
      }
    }
    expect(localizePath("/en//evil.com", "pt")).toBe("/");
  });
});
