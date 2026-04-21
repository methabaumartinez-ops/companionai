"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import styles from "./LocaleSwitcher.module.css";

const LOCALE_FLAGS: Record<string, string> = {
  "de-CH": "🇨🇭 DE",
  "fr-CH": "🇨🇭 FR",
  "it-CH": "🇨🇭 IT",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newLocale = e.target.value;
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className={styles.switcher}>
      <select
        value={locale}
        onChange={handleChange}
        className={styles.select}
        aria-label="Language"
      >
        {Object.entries(LOCALE_FLAGS).map(([loc, label]) => (
          <option key={loc} value={loc}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
