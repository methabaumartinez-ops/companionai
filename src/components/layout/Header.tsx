"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { useAuthStore } from "@/store/authStore";
import styles from "./Header.module.css";

export function Header() {
  const t = useTranslations("nav");
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        {/* Left — Spacer for mobile menu */}
        <div className={styles.headerLeft}>
          <button className={styles.mobileMenuBtn} aria-label="Menu">
            ☰
          </button>
        </div>

        {/* Right — Actions */}
        <div className={styles.headerRight}>
          <LocaleSwitcher />

          {isAuthenticated ? (
            <div className={styles.userMenu} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                Hallo, <strong style={{color:"white"}}>{user?.name}</strong>
              </span>
              <button 
                onClick={() => logout()} 
                className="btn btn-ghost" 
                style={{ padding: "8px 16px" }}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className={`btn btn-ghost ${styles.loginBtn}`}>
                {t("login")}
              </Link>

              <Link href="/auth/register" className={`btn btn-primary ${styles.registerBtn}`}>
                {t("register")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
