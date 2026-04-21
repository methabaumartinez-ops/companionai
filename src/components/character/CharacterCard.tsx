"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Character } from "@/lib/demo-data";
import styles from "./CharacterCard.module.css";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const t = useTranslations("catalog");

  return (
    <Link href={`/character/${character.slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {/* Character portrait image */}
        <img
          src={character.imageUrl}
          alt={character.name}
          className={styles.image}
          loading="lazy"
        />

        {/* Flag badge */}
        <span className={styles.flag}>{character.flag}</span>

        {/* Online indicator */}
        {character.isOnline && (
          <span className={styles.onlineBadge}>
            <span className="online-indicator" />
          </span>
        )}

        {/* Hover overlay */}
        <div className={styles.overlay}>
          <span className={`btn btn-primary btn-sm ${styles.chatBtn}`}>
            💬 {t("chatNow")}
          </span>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{character.name}</h3>
          <span className={styles.age}>
            {character.age}
          </span>
        </div>
        <p className={styles.trait}>{character.trait}</p>
        <p className={styles.description}>{character.description}</p>
      </div>
    </Link>
  );
}
