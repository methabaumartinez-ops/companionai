"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ParticlesEffect } from "@/components/ui/ParticlesEffect";
import styles from "./PricingContent.module.css";

const PLANS = [
  {
    id: "yearly",
    months: 12,
    pricePerMonth: 3.89,
    originalPrice: 12.99,
    discountPercent: 70,
    isBest: true,
  },
  {
    id: "quarterly",
    months: 3,
    pricePerMonth: 7.99,
    originalPrice: 12.99,
    discountPercent: 38,
    isBest: false,
  },
  {
    id: "monthly",
    months: 1,
    pricePerMonth: 12.99,
    originalPrice: null,
    discountPercent: 0,
    isBest: false,
  },
];

const BENEFITS = [
  "unlimitedMessages",
  "createAI",
  "uncensoredPhotos",
  "outfits",
  "freeCredits",
  "memory",
  "chatHistory",
  "voiceMessages",
  "roleplay",
  "privateGallery",
  "newFeatures",
  "prioritySupport",
] as const;

export function PricingContent() {
  const t = useTranslations("pricing");
  const [selectedPlan, setSelectedPlan] = useState("yearly");

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <ParticlesEffect />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t("title")}{" "}
            <span className={styles.heroAccent}>{t("titleAccent")}</span>
          </h1>
          <p className={styles.heroSubtitle}>{t("subtitle")}</p>
        </div>
      </section>

      {/* Plans + Benefits */}
      <div className={styles.mainGrid}>
        {/* Plans Column */}
        <div className={styles.plansColumn}>
          {PLANS.map((plan) => (
            <button
              key={plan.id}
              className={`${styles.planCard} ${
                selectedPlan === plan.id ? styles.planSelected : ""
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.isBest && (
                <span className={styles.bestBadge}>{t("bestOption")}</span>
              )}
              <div className={styles.planInfo}>
                <span className={styles.planDuration}>
                  {plan.months} {plan.months > 1 ? t("months") : t("month")}
                </span>
                {plan.discountPercent > 0 && (
                  <span className={styles.discountBadge}>
                    {plan.discountPercent}% {t("discount")}
                  </span>
                )}
              </div>
              <div className={styles.planPrice}>
                {plan.originalPrice && (
                  <span className={styles.originalPrice}>
                    CHF {plan.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className={styles.currentPrice}>
                  CHF {plan.pricePerMonth.toFixed(2)}
                </span>
                <span className={styles.perMonth}>{t("perMonth")}</span>
              </div>
            </button>
          ))}

          {/* Pay button */}
          <button className={`btn btn-primary btn-lg ${styles.payBtn}`}>
            {t("payWith")} PayPal
          </button>

          {/* Trust signals */}
          <div className={styles.trustSignals}>
            <span>✓ {t("noHiddenFees")}</span>
            <span>🔒 {t("securePayment")}</span>
            <span>🔐 {t("encrypted")}</span>
          </div>
        </div>

        {/* Benefits Column */}
        <div className={styles.benefitsColumn}>
          <h2 className={styles.benefitsTitle}>
            Beneficios <span className={styles.heroAccent}>Premium</span>
          </h2>
          <ul className={styles.benefitsList}>
            {BENEFITS.map((benefit) => (
              <li key={benefit} className={styles.benefitItem}>
                <span className={styles.benefitIcon}>✦</span>
                <span>{t(`benefits.${benefit}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
