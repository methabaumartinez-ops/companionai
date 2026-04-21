import { CharacterGrid } from "@/components/character/CharacterGrid";
import { DEMO_CHARACTERS } from "@/lib/demo-data";

export default function AnimeCatalogPage() {
  const animeCharacters = DEMO_CHARACTERS.filter(c => c.category === "anime");
  return (
    <div style={{ padding: "var(--spacing-lg)", maxWidth: "var(--content-max-width)", margin: "0 auto" }}>
      <CharacterGrid characters={animeCharacters} title="Anime Companions" />
    </div>
  );
}
