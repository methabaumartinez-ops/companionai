import { getTranslations } from "next-intl/server";
import { CharacterGrid } from "@/components/character/CharacterGrid";
import { DEMO_CHARACTERS } from "@/lib/demo-data";

export default async function CatalogPage() {
  const t = await getTranslations("catalog");
  return (
    <div style={{ padding: "var(--spacing-lg)", maxWidth: "var(--content-max-width)", margin: "0 auto" }}>
      <CharacterGrid characters={DEMO_CHARACTERS} title={t("title")} />
    </div>
  );
}
