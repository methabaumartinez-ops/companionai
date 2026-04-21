"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "../login/LoginForm.module.css";

export function RegisterForm() {
  const t = useTranslations("nav");
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ageConfirm, setAgeConfirm] = useState(false);
  const [termsAccept, setTermsAccept] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) return;
    if (!ageConfirm || !termsAccept) return;
    setLoading(true);
    // TODO: Supabase auth integration + age gate persistence
    console.log("Register:", { email, password, ageConfirm, termsAccept });
    setLoading(false);
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.header}>
          <span className={styles.logoIcon}>✦</span>
          <h1 className={styles.title}>
            <span className={styles.logoBold}>companion</span>
            <span className={styles.logoAccent}>AI</span>
          </h1>
          <p className={styles.subtitle}>{t("register")}</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input
              type="email"
              className="input"
              placeholder="email@beispiel.ch"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Passwort</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Passwort bestätigen</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Age Gate */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              <input
                type="checkbox"
                checked={ageConfirm}
                onChange={(e) => setAgeConfirm(e.target.checked)}
                required
                style={{ marginTop: "3px", accentColor: "var(--accent-primary)" }}
              />
              {tAuth("ageGateConfirm")}
            </label>

            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              <input
                type="checkbox"
                checked={termsAccept}
                onChange={(e) => setTermsAccept(e.target.checked)}
                required
                style={{ marginTop: "3px", accentColor: "var(--accent-primary)" }}
              />
              {tAuth("ageGateAcceptTerms")}
            </label>
          </div>

          <button
            type="submit"
            className={`btn btn-primary btn-lg ${styles.submitBtn}`}
            disabled={loading || !ageConfirm || !termsAccept}
          >
            {loading ? tCommon("loading") : t("register")}
          </button>

          <div className="divider">oder</div>

          {/* Google OAuth */}
          <button type="button" className={`btn btn-secondary ${styles.oauthBtn}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>
        </form>

        <p className={styles.footer}>
          Bereits ein Konto?{" "}
          <Link href="/auth/login" className={styles.link}>
            {t("login")}
          </Link>
        </p>
      </div>
    </div>
  );
}
