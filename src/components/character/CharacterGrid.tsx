"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CharacterCard } from "./CharacterCard";
import type { Character } from "@/lib/demo-data";
import styles from "./CharacterGrid.module.css";

const ETHNICITY_FILTERS = [
  "all",
  "caucasian",
  "latina",
  "african",
  "arab",
  "asian",
  "blonde",
  "brunette",
  "redhead",
] as const;

interface CharacterGridProps {
  characters: Character[];
  title?: string;
}

export function CharacterGrid({ characters, title }: CharacterGridProps) {
  const t = useTranslations("catalog");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered =
    activeFilter === "all"
      ? characters
      : characters.filter((c) => c.ethnicity === activeFilter);

  return (
    <section className={styles.section}>
      {/* Section Title */}
      <div className={styles.titleRow}>
        <h2 className={styles.title}>{title || t("title")}</h2>
      </div>

      {/* Filter Bar */}
      <div className={styles.filterBar}>
        <div className={styles.filterScroll}>
          {ETHNICITY_FILTERS.map((filter) => (
            <button
              key={filter}
              className={`chip ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {t(filter === "all" ? "all" : filter)}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {filtered.map((character, index) => (
          <div
            key={character.id}
            className={styles.gridItem}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <CharacterCard character={character} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <p>Keine Ergebnisse gefunden</p>
        </div>
      )}
    </section>
  );
}
