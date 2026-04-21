import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["de-CH", "fr-CH", "it-CH"],
  defaultLocale: "de-CH",
  localePrefix: "as-needed",
});
