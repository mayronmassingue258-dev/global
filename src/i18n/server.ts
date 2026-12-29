import { headers } from "next/headers";
import { DEFAULT_LOCALE, getDictionary, isLocale, type Locale } from "./config";

/** Idioma do pedido atual, definido pela URL (ver middleware). */
export async function getLocale(): Promise<Locale> {
  const value = (await headers()).get("x-gs-locale");
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Dicionário do pedido atual (componentes de servidor). */
export async function getT() {
  return getDictionary(await getLocale());
}
