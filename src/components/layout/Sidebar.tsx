"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "./Sidebar.module.css";

const NAV_ITEMS = [
  { key: "explore", icon: "🔍", href: "/" },
  { key: "companions", icon: "💕", href: "/catalog" },
  { key: "anime", icon: "🎌", href: "/catalog/anime" },
  { key: "chat", icon: "💬", href: "/chat" },
  { key: "gallery", icon: "🖼️", href: "/gallery" },
  { key: "albums", icon: "📸", href: "/albums" },
  { key: "myAI", icon: "🤖", href: "/my-ai" },
  { key: "tokens", icon: "💎", href: "/wallet" },
  { key: "subscription", icon: "⭐", href: "/pricing" },
] as const;

export function Sidebar() {
  const t = useTranslations("nav");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      {/* Logo */}
      <div className={styles.logo}>
        <Link href="/" className={styles.logoLink}>
          <span className={styles.logoIcon}>✦</span>
          {!collapsed && (
            <span className={styles.logoText}>
              <span className={styles.logoBold}>companion</span>
              <span className={styles.logoAccent}>AI</span>
            </span>
          )}
        </Link>
        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? "▸" : "◂"}
        </button>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={styles.navItem}
            title={collapsed ? t(item.key) : undefined}
          >
            {!collapsed && <span className={styles.navLabel}>{t(item.key)}</span>}
            {collapsed && <span className={styles.navLabelShort}>{t(item.key).charAt(0)}</span>}
          </Link>
        ))}
      </nav>

      {/* Create Character CTA */}
      <div className={styles.createCta}>
        <Link href="/creator" className={`btn btn-primary ${styles.createBtn}`}>
          {!collapsed && <span>{t("createCharacter")}</span>}
          {collapsed && <span>+</span>}
        </Link>
      </div>
    </aside>
  );
}
