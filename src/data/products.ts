import s1 from "@/assets/sneaker-1.jpg";
import s2 from "@/assets/sneaker-2.jpg";
import s3 from "@/assets/sneaker-3.jpg";
import s4 from "@/assets/sneaker-4.jpg";
import s5 from "@/assets/sneaker-5.jpg";
import s6 from "@/assets/sneaker-6.jpg";

export type Availability = "available" | "limited" | "sold-out" | "upcoming";
export type ReleaseMethod = "fcfs" | "raffle" | "draw" | "in-store-only";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  model: string;
  colorway: string;
  sku: string;
  retailPrice: number;
  releaseYear: number;
  releaseDate?: string;
  category: string[];
  tags: string[];
  image: string;
  availability: Availability;
  isNew: boolean;
  isFeatured: boolean;
  description: string;
  history?: string;
}

export const products: Product[] = [
  {
    id: "1", slug: "arenak-court-noir",
    name: "Arenak Court Noir", brand: "Arenak", brandSlug: "arenak",
    model: "Court Hi", colorway: "Triple Black", sku: "AK-001-CN",
    retailPrice: 2899000, releaseYear: 2026,
    category: ["basketball", "lifestyle"], tags: ["limited", "blackout"],
    image: s1, availability: "limited", isNew: true, isFeatured: true,
    description: "All-black tonal execution on the Court Hi silhouette. Matte mesh, leather overlays, blackout sole.",
    history: "Originally drafted for the '95 indoor circuit, the Court Hi returns with a stripped-down all-black build that pays homage to the after-hours pickup scene.",
  },
  {
    id: "2", slug: "dunkard-panda",
    name: "Dunkard Low Panda", brand: "Dunkard", brandSlug: "dunkard",
    model: "Low", colorway: "Panda", sku: "DK-2026-PN",
    retailPrice: 1899000, releaseYear: 2026,
    category: ["lifestyle", "skate"], tags: ["og-colorway", "restock"],
    image: s2, availability: "available", isNew: true, isFeatured: true,
    description: "The Panda is the everyday workhorse. Leather upper, classic split colorblock, vulcanized sole.",
  },
  {
    id: "3", slug: "vortek-runner-fog",
    name: "Vortek Runner Fog", brand: "Vortek", brandSlug: "vortek",
    model: "Runner V3", colorway: "Fog Grey", sku: "VK-V3-FG",
    retailPrice: 2299000, releaseYear: 2025,
    category: ["running", "retro"], tags: ["chunky", "y2k"],
    image: s3, availability: "available", isNew: false, isFeatured: false,
    description: "Chunky suede runner with tonal grey overlays. The early-2000s archive recharged for now.",
  },
  {
    id: "4", slug: "haze-collab-acid",
    name: "Haze × GRAIL Acid", brand: "Haze", brandSlug: "haze",
    model: "Air-One", colorway: "Acid Yellow", sku: "HZ-GRL-AC",
    retailPrice: 3599000, releaseYear: 2026,
    category: ["collab", "lifestyle"], tags: ["limited", "collab"],
    image: s4, availability: "upcoming", isNew: true, isFeatured: true,
    releaseDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 9).toISOString(),
    description: "Exclusive GRAIL® collaboration drop. Acid yellow mesh, blacked-out cage, visible air unit.",
    history: "A capsule of 300 pairs worldwide, drawn via online raffle. Numbered insole, hand-finished tongue label.",
  },
  {
    id: "5", slug: "klassico-court-cream",
    name: "Klassico Court Cream", brand: "Klassico", brandSlug: "klassico",
    model: "Court 80", colorway: "Cream / Sienna", sku: "KL-C80-CR",
    retailPrice: 1599000, releaseYear: 2025,
    category: ["lifestyle", "retro"], tags: ["minimal", "everyday"],
    image: s5, availability: "available", isNew: false, isFeatured: false,
    description: "Classic court silhouette in cream leather with sienna accents. Quiet luxury, daily driver.",
  },
  {
    id: "6", slug: "courtside-red-og",
    name: "Courtside Red OG", brand: "Courtside", brandSlug: "courtside",
    model: "Hi 84", colorway: "Varsity Red", sku: "CS-84-VR",
    retailPrice: 2799000, releaseYear: 2026,
    category: ["basketball", "retro"], tags: ["og-colorway", "restock"],
    image: s6, availability: "limited", isNew: true, isFeatured: true,
    releaseDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
    description: "The 1984 silhouette returns in its original varsity red colorway. Cracked leather, OG cushion.",
  },
];

export const brands = [
  { slug: "arenak", name: "Arenak", description: "Performance basketball heritage. Founded '92, recharged for now.", featured: "1" },
  { slug: "dunkard", name: "Dunkard", description: "Skate-rooted, court-built. Every silhouette tells a story.", featured: "2" },
  { slug: "vortek", name: "Vortek", description: "Running tech of the y2k era, reissued without compromise.", featured: "3" },
  { slug: "haze", name: "Haze", description: "Tokyo-born studio working in limited capsules.", featured: "4" },
  { slug: "klassico", name: "Klassico", description: "Quiet, classic, considered. Italian leather only.", featured: "5" },
  { slug: "courtside", name: "Courtside", description: "1984 to now. Original silhouettes, original colorways.", featured: "6" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getByBrand = (slug: string) => products.filter((p) => p.brandSlug === slug);
export const getRelated = (p: Product) => products.filter((x) => x.id !== p.id && (x.brandSlug === p.brandSlug || x.category.some((c) => p.category.includes(c)))).slice(0, 4);

export const formatIDR = (n: number) => `IDR ${n.toLocaleString("id-ID")}`;
