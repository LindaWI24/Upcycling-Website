export type GalleryCategoryId =
  | "schmuck"
  | "schluesselanhaenger"
  | "deko"
  | "engel-baeume"
  | "bilder";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: GalleryCategoryId;
  subcategory: string;
  rotation?: number;
  objectPosition?: string;
  alsoIn?: Partial<Record<GalleryCategoryId, string>>;
}

export const galleryCategories: {
  id: GalleryCategoryId;
  name: string;
  description: string;
  cover?: string;
  coverRotation?: number;
}[] = [
  {
    id: "schmuck",
    name: "Schmuck",
    description: "Ketten und Ohrringe",
    cover: "/images/Kettenanhänger.jpeg",
  },
  {
    id: "bilder",
    name: "Bilder",
    description: "Kunstvolle Wandbilder",
    cover: "/images/IMG_0450.JPEG",
  },
  {
    id: "engel-baeume",
    name: "Engel & Bäume",
    description: "Engel, Sterne und festliche Figuren",
    cover: "/images/Engel (1).JPEG",
  },
  {
    id: "deko",
    name: "Deko",
    description: "Besondere Ideen für dein Zuhause",
    cover: "/images/IMG_0459.JPEG",
  },
  {
    id: "schluesselanhaenger",
    name: "Schlüsselanhänger",
    description: "Kleine Begleiter für unterwegs",
    cover: "/images/Deko (1).jpg",
    coverRotation: 90,
  },
];

function createItems(
  category: GalleryCategoryId,
  subcategory: string,
  sources: string[],
  title: string,
  rotations: Record<number, number> = {},
  numbering?: number[],
  alsoIn?: Partial<Record<GalleryCategoryId, string>>,
): GalleryItem[] {
  return sources.map((src, index) => ({
    id: src,
    src,
    title: `${title} ${numbering?.[index] ?? index + 1}`,
    category,
    subcategory,
    rotation: rotations[index],
    alsoIn,
  }));
}

function importedItems(
  category: GalleryCategoryId,
  subcategory: string,
  imageNumbers: number[],
  title: string,
): GalleryItem[] {
  return createItems(
    category,
    subcategory,
    imageNumbers.map((number) => `/images/galerie/IMG_${number}.webp`),
    title,
  );
}

const necklaces = [1, 2, 5, 6, 12, 13].map(
  (number) => `/images/Kette (${number}).jpg`,
);

const earrings = [
  "/images/Ohrringe_Welle_lachs.jpg",
  "/images/Ohrringe_Welle_orange.jpg",
  "/images/Ohrringe_Welle_türkis.jpg",
];

const pictureSources = [
  451, 449, 445, 443, 441, 439, 437, 435, 433, 428, 426, 424, 421, 417, 415, 453,
].map((number) => `/images/IMG_0${number}.JPEG`);

const decorSources = [
  "/images/IMG_0455.JPEG",
];

const keychainSources = [
  "/images/Deko (1).jpg",
  "/images/Deko (3).jpg",
  "/images/Deko (2).jpg",
  "/images/Deko (4).jpg",
];

const treeSources = [
  "/images/Engel (1).JPEG",
  "/images/Engel (2).JPEG",
];

const angelSources = [
  "/images/Engel Fliegend (1).JPEG",
  "/images/Engel (3).JPEG",
  "/images/Engel Fliegend (2).JPEG",
  "/images/Engel (4).JPEG",
  "/images/Engel Fliegend (3).JPEG",
  "/images/Engel (5).JPEG",
  "/images/Engel Fliegend (4).JPEG",
  "/images/Engel (6).JPEG",
  "/images/Engel Fliegend (5).JPEG",
  "/images/Engel Fliegend (6).JPEG",
];

const galleryItemsToNumber: GalleryItem[] = [
  ...createItems("schmuck", "Ketten", necklaces, "Kette", {
    0: 90,
    1: 90,
    2: 90,
    3: 90,
    4: 90,
    5: 90,
  }, [1, 2, 3, 4, 5, 6]),
  ...createItems(
    "schmuck",
    "Kugelketten",
    [
      "/images/Kette (3).jpg",
      "/images/Kette (4).jpg",
      "/images/Kette (7).jpg",
      "/images/Kette (9).jpg",
      "/images/Kette (10).jpg",
      "/images/Kette (11).jpg",
    ],
    "Kugelkette",
    { 0: 90, 1: 90 },
    [1, 2, 3, 4, 5, 6],
  ),
  ...createItems("schmuck", "Ketten", ["/images/Kugelreif.jpeg"], "Kugelreif"),
  ...createItems("schmuck", "Ohrringe", earrings, "Ohrringe"),
  ...importedItems(
    "schmuck",
    "Ohrringe",
    [2180, 2182, 2183, 2185, 2186, 2187, 2188, 2189, 2190, 2191, 2194, 2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205],
    "Ohrringe",
  ),
  ...importedItems(
    "schmuck",
    "Ketten",
    [2206, 2209, 2210, 2214, 2215, 2216, 2218, 2219, 2220, 2221, 2222],
    "Kette",
  ).map((item, index) => ({
    ...item,
    title: `Kette ${[7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18][index]}`,
  })),
  ...createItems("bilder", "Leinwand", ["/images/IMG_0450.JPEG"], "Leinwand"),
  ...createItems("bilder", "Wandbilder", pictureSources, "Wandbild"),
  ...createItems("deko", "Weitere Deko", decorSources, "Dekoration"),
  ...createItems("schluesselanhaenger", "Schlüsselanhänger", keychainSources, "Schlüsselanhänger", {
    0: 90,
    1: 90,
    2: 90,
    3: 90,
  }),
  ...createItems("engel-baeume", "Bäume", treeSources, "Baum"),
  ...createItems("engel-baeume", "Engel", angelSources, "Engel"),
  ...importedItems("deko", "Blumen", [2241, 2245, 2246, 2249], "Blumendeko"),
  ...importedItems("deko", "Blumen", [2251], "Blumendeko"),
  ...createItems("deko", "Blumen", ["/images/IMG_0463.JPEG"], "Blumendeko"),
  ...createItems("deko", "Blumen", ["/images/IMG_0456.JPEG"], "Blumendeko"),
  ...createItems(
    "deko",
    "Blumen",
    ["/images/IMG_0459.JPEG", "/images/IMG_0461.JPEG"],
    "Blumendeko",
  ),
  ...importedItems("bilder", "Wandbilder", [2223, 2229], "Wandbild"),
  ...createItems(
    "deko",
    "Holzsterne & 3D-Herzen",
    [2234, 2235, 2236, 2238, 2239, 2240].map((number) => `/images/galerie/IMG_${number}.webp`),
    "3D-Herz",
    {},
    [1, 2, 3, 5, 6, 7],
  ),
  ...createItems(
    "deko",
    "Kerzenständer",
    [
      "/images/Deko (5).jpg",
      "/images/Deko (6).jpg",
      "/images/Deko (7).jpg",
      "/images/Deko (8).jpg",
      "/images/Deko (10).jpg",
      "/images/Deko (9).jpg",
    ],
    "Kerzenständer",
  ),
  ...createItems(
    "deko",
    "Zwerge & Wichtel",
    ["/images/galerie/IMG_2257.webp", "/images/galerie/IMG_2258.webp"],
    "Zwerg",
  ),
  ...importedItems("deko", "Zwerge & Wichtel", [2271], "Wichtel"),
  ...importedItems("deko", "Schneeflocken", [2264, 2266, 2268, 2269], "Schneeflocke"),
  ...importedItems("deko", "Elche", [2272, 2273, 2274], "Elch").map((item, index) =>
    index === 1 ? { ...item, objectPosition: "center 35%" } : item,
  ),
  ...importedItems("deko", "Weitere Deko", [2283], "Schnecke"),
  ...importedItems("bilder", "Sprüche", [2227, 2231, 2232, 2233], "Spruchbild"),
  ...createItems("bilder", "Sprüche", ["/images/IMG_0457.JPEG"], "Spruchbild"),
  ...createItems(
    "engel-baeume",
    "Engel",
    [2275, 2278, 2280, 2279].map((number) => `/images/galerie/IMG_${number}.webp`),
    "Holzstern",
    {},
    undefined,
    { deko: "Holzsterne & 3D-Herzen" },
  ),
];

export function isInGalleryCategory(item: GalleryItem, category: GalleryCategoryId): boolean {
  return item.category === category || item.alsoIn?.[category] !== undefined;
}

export function getGalleryItemSubcategory(
  item: GalleryItem,
  category?: GalleryCategoryId,
): string {
  return category && category !== item.category
    ? item.alsoIn?.[category] ?? item.subcategory
    : item.subcategory;
}

export function sortGalleryItems(items: GalleryItem[]): GalleryItem[] {
  return [...items].sort((first, second) =>
    first.title.localeCompare(second.title, "de", { numeric: true, sensitivity: "base" }),
  );
}

const itemCounters = new Map<string, number>();

export const galleryItems = galleryItemsToNumber.map((item) => {
  if (item.category === "schmuck" && item.subcategory !== "Ohrringe") return item;
  if (
    item.category === "deko" &&
    item.subcategory === "Holzsterne & 3D-Herzen" &&
    item.title.startsWith("3D-Herz ")
  ) {
    return item;
  }

  const titlePrefix = item.title.replace(/ \d+$/, "");
  const key = `${item.category}:${item.subcategory}:${titlePrefix}`;
  const number = (itemCounters.get(key) ?? 0) + 1;
  itemCounters.set(key, number);

  return {
    ...item,
    title: `${titlePrefix} ${number}`,
  };
});
