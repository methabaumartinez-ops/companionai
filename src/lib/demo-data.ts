// Demo data for MVP — will be replaced with Supabase queries
export interface Character {
  id: string;
  slug: string;
  name: string;
  age: number;
  trait: string;
  description: string;
  nationality: string;
  flag: string;
  category: "girls" | "anime";
  ethnicity: string;
  isOnline: boolean;
  imageUrl: string;
}

export const DEMO_CHARACTERS: Character[] = [
  {
    id: "1",
    slug: "lena",
    name: "Lena",
    age: 23,
    trait: "Studentin",
    description: "Eine charmante Studentin aus Zürich mit einer Leidenschaft für Kunst und tiefgründige Gespräche.",
    nationality: "Schweiz",
    flag: "🇨🇭",
    category: "girls",
    ethnicity: "caucasian",
    isOnline: true,
    imageUrl: "/images/characters/lena.jpg",
  },
  {
    id: "2",
    slug: "sofia",
    name: "Sofia",
    age: 25,
    trait: "Kreativ",
    description: "Eine kreative Seele aus Genf, die gerne neue Dinge entdeckt und abenteuerlustig ist.",
    nationality: "Schweiz",
    flag: "🇨🇭",
    category: "girls",
    ethnicity: "latina",
    isOnline: true,
    imageUrl: "/images/characters/sofia.svg",
  },
  {
    id: "3",
    slug: "mika",
    name: "Mika",
    age: 21,
    trait: "Verspielt",
    description: "Eine verspielte und liebevolle Persönlichkeit mit einem Herz aus Gold.",
    nationality: "Japan",
    flag: "🇯🇵",
    category: "anime",
    ethnicity: "asian",
    isOnline: false,
    imageUrl: "/images/characters/mika.svg",
  },
  {
    id: "4",
    slug: "elena",
    name: "Elena",
    age: 24,
    trait: "Romantisch",
    description: "Eine romantische und einfühlsame Begleiterin, die unvergessliche Momente schafft.",
    nationality: "Italien",
    flag: "🇮🇹",
    category: "girls",
    ethnicity: "caucasian",
    isOnline: true,
    imageUrl: "/images/characters/elena.svg",
  },
  {
    id: "5",
    slug: "amara",
    name: "Amara",
    age: 22,
    trait: "Selbstbewusst",
    description: "Eine selbstbewusste und charismatische Frau, die weiss, was sie will.",
    nationality: "Brasilien",
    flag: "🇧🇷",
    category: "girls",
    ethnicity: "latina",
    isOnline: true,
    imageUrl: "/images/characters/amara.jpg",
  },
  {
    id: "6",
    slug: "yuki",
    name: "Yuki",
    age: 20,
    trait: "Schüchtern",
    description: "Ein zartes und schüchternes Mädchen mit einer bezaubernden Persönlichkeit.",
    nationality: "Japan",
    flag: "🇯🇵",
    category: "anime",
    ethnicity: "asian",
    isOnline: true,
    imageUrl: "/images/characters/yuki.jpg",
  },
  {
    id: "7",
    slug: "nina",
    name: "Nina",
    age: 26,
    trait: "Intellektuell",
    description: "Eine intellektuelle und weltoffene Begleiterin mit einem scharfen Verstand.",
    nationality: "Frankreich",
    flag: "🇫🇷",
    category: "girls",
    ethnicity: "caucasian",
    isOnline: false,
    imageUrl: "/images/characters/nina.jpg",
  },
  {
    id: "8",
    slug: "sakura",
    name: "Sakura",
    age: 19,
    trait: "Energetisch",
    description: "Eine energetische und fröhliche Persönlichkeit, die jeden Tag zu einem Abenteuer macht.",
    nationality: "Japan",
    flag: "🇯🇵",
    category: "anime",
    ethnicity: "asian",
    isOnline: true,
    imageUrl: "/images/characters/sakura.jpg",
  },
];
