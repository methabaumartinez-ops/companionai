import { CharacterProfile } from "./CharacterProfile";
import { DEMO_CHARACTERS } from "@/lib/demo-data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return DEMO_CHARACTERS.map((c) => ({ slug: c.slug }));
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const character = DEMO_CHARACTERS.find((c) => c.slug === slug);

  if (!character) {
    notFound();
  }

  return <CharacterProfile character={character} />;
}
