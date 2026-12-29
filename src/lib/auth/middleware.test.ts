import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { middleware } from "@/middleware";
import { PROTECTED_PREFIXES } from "./routes";

describe("middleware", () => {
  it("protege todas as áreas de PROTECTED_PREFIXES, nos dois idiomas", () => {
    for (const prefix of PROTECTED_PREFIXES) {
      for (const [base, login] of [["", "/login"], ["/en", "/en/login"]]) {
        const res = middleware(new NextRequest(`http://localhost:3000${base}${prefix}/x`));
        expect(new URL(res.headers.get("location")!).pathname).toBe(login);
      }
    }
  });
});
