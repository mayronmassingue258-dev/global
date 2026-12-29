const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let names: Map<string, string> | undefined;

/** "United Kingdom" ou "UK" viram o nome em português que a API usa. Texto não reconhecido passa igual. */
export function canonicalCountry(input: string): string {
  if (!names) {
    const pt = new Intl.DisplayNames(["pt-BR"], { type: "region", fallback: "none" });
    const en = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
    const map = new Map<string, string>();
    for (const a of LETTERS) for (const b of LETTERS) {
      const target = pt.of(a + b);
      const english = en.of(a + b);
      if (target && english) map.set(normalize(english), target);
    }
    for (const [alias, code] of [["uk", "GB"], ["usa", "US"], ["eua", "US"]] as const) map.set(alias, pt.of(code)!);
    names = map;
  }
  return names.get(normalize(input)) ?? input;
}
