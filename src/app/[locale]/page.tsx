import { HeroBanner } from "@/components/ui/HeroBanner";
import { CharacterGrid } from "@/components/character/CharacterGrid";
import { DEMO_CHARACTERS } from "@/lib/demo-data";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <HeroBanner />
      <CharacterGrid characters={DEMO_CHARACTERS} />
    </div>
  );
}
