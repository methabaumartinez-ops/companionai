"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Character } from "@/lib/demo-data";
import styles from "./CharacterProfile.module.css";

const TRAITS = [
  { key: "creativity", label: "Kreativität", value: 75 },
  { key: "flirtiness", label: "Coquetería", value: 60 },
  { key: "empathy", label: "Empathie", value: 85 },
  { key: "humor", label: "Humor", value: 70 },
  { key: "romance", label: "Romantik", value: 80 },
  { key: "jealousy", label: "Eifersucht", value: 30 },
  { key: "confidence", label: "Selbstvertrauen", value: 65 },
  { key: "intelligence", label: "Intelligenz", value: 90 },
];

interface CharacterProfileProps {
  character: Character;
}

export function CharacterProfile({ character }: CharacterProfileProps) {
  const t = useTranslations("catalog");

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img 
            src={character.imageUrl} 
            alt={character.name} 
            className={styles.image} 
          />
        </div>
        <div className={styles.heroInfo}>
          <div className={styles.nameRow}>
            <h1 className={styles.name}>{character.name}</h1>
            <span className={styles.age}>{character.age}</span>
            <span className={styles.flag}>{character.flag}</span>
            {character.isOnline && (
              <span className={styles.onlineTag}>
                <span className="online-indicator" />
                {t("online")}
              </span>
            )}
          </div>
          <p className={styles.trait}>{character.trait}</p>
          <p className={styles.bio}>{character.description}</p>

          <Link href="/auth/register" className={`btn btn-primary btn-lg ${styles.chatCta}`}>
            💬 {t("chatNow")}
          </Link>
        </div>
      </section>

      {/* Personality Traits */}
      <section className={styles.traitsSection}>
        <h2 className={styles.sectionTitle}>Persönlichkeit</h2>
        <div className={styles.traitsGrid}>
          {TRAITS.map((trait) => (
            <div key={trait.key} className={styles.traitItem}>
              <div className={styles.traitHeader}>
                <span className={styles.traitLabel}>{trait.label}</span>
                <span className={styles.traitValue}>{trait.value}%</span>
              </div>
              <div className={styles.traitBar}>
                <div
                  className={styles.traitFill}
                  style={{ width: `${trait.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Preview */}
      <section className={styles.photosSection}>
        <h2 className={styles.sectionTitle}>Fotos</h2>
        <div className={styles.photosGrid}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={styles.photoPlaceholder}>
              <span className={styles.lockIcon}>🔒</span>
              <span className={styles.lockText}>Premium</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
