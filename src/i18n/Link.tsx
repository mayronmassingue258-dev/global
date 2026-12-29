"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "./I18nProvider";
import { localizePath } from "./paths";

/** next/link que mantém o idioma da página atual. */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const locale = useLocale();
  return <NextLink href={typeof href === "string" ? localizePath(href, locale) : href} {...props} />;
}
