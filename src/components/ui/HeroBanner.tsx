"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ParticlesEffect } from "./ParticlesEffect";
import styles from "./HeroBanner.module.css";

export function HeroBanner() {
  const t = useTranslations("hero");

  return (
    <section className={styles.hero}>
      <ParticlesEffect />

      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          {t("title")}{" "}
          <span className={styles.titleAccent}>{t("titleAccent")}</span>
          {t("titleEnd") && ` ${t("titleEnd")}`}
        </h1>
        <p className={styles.subtitle}>{t("subtitle")}</p>
        <Link href="/auth/register" className={`btn btn-primary btn-lg ${styles.cta}`}>
          {t("cta")}
        </Link>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.carousel}>
          <div className={`${styles.imageCard} ${styles.img1}`}>
            <img src="/images/characters/lena.jpg" alt="Blonde neon" />
          </div>
          <div className={`${styles.imageCard} ${styles.img2}`}>
            <img src="/images/characters/amara.jpg" alt="Black lace" />
          </div>
          <div className={`${styles.imageCard} ${styles.img3}`}>
            <img src="/images/characters/yuki.jpg" alt="Blue wrap" />
          </div>
        </div>
      </div>

      {/* Decorative gradient orbs */}
      <div className={styles.orbLeft} />
      <div className={styles.orbRight} />
    </section>
  );
}
