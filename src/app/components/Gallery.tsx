import { useState } from "react";
import { Link } from "react-router";
import {
  galleryCategories,
  galleryItems,
  getGalleryItemSubcategory,
  isInGalleryCategory,
  sortGalleryItems,
  type GalleryCategoryId,
} from "../data/galleryData";
import { GalleryGrid } from "./GalleryGrid";
import { optimizedImageSource } from "../utils/optimizedImageSource";

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId | "alle">("alle");
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [mixedItems] = useState(() => shuffleItems(galleryItems));

  const subcategories = Array.from(
    new Set(
      mixedItems
        .filter((item) => activeCategory === "alle" || isInGalleryCategory(item, activeCategory))
        .map((item) =>
          getGalleryItemSubcategory(item, activeCategory === "alle" ? undefined : activeCategory),
        ),
    ),
  );
  const filteredItems = mixedItems.filter(
    (item) =>
      (activeCategory === "alle" || isInGalleryCategory(item, activeCategory)) &&
      (!activeSubcategory ||
        getGalleryItemSubcategory(item, activeCategory === "alle" ? undefined : activeCategory) ===
          activeSubcategory),
  );
  const visibleItems =
    activeCategory === "alle" && !activeSubcategory
      ? filteredItems
      : sortGalleryItems(filteredItems);

  const selectCategory = (category: GalleryCategoryId | "alle") => {
    setActiveCategory(category);
    setActiveSubcategory(null);
  };

  return (
    <div className="w-full">
      <section className="bg-primary py-6 sm:py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/80 sm:text-sm">
            Handgemacht aus Kaffeekapseln
          </p>
          <h1 className="text-2xl text-white sm:text-3xl md:text-4xl">Unsere Galerie</h1>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl text-foreground sm:mb-6 sm:text-2xl md:text-3xl">
            Direkt zu einem Thema
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {galleryCategories.map((category) => (
              <Link
                key={category.id}
                to={`/galerie/${category.id}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-24 overflow-hidden bg-muted sm:h-32 lg:h-40">
                  {category.cover && (
                    <img
                      src={optimizedImageSource(category.cover)}
                      alt=""
                      style={
                        category.coverRotation
                          ? { transform: `rotate(${category.coverRotation}deg) scale(1.42)` }
                          : undefined
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm text-foreground sm:text-lg">{category.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{category.description}</p>
                  <span className="mt-2 block text-[10px] text-muted-foreground sm:mt-3 sm:text-xs">
                    {galleryItems.filter((item) => isInGalleryCategory(item, category.id)).length}{" "}
                    {galleryItems.filter((item) => isInGalleryCategory(item, category.id)).length === 1
                      ? "Bild"
                      : "Bilder"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-8 sm:py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 sm:mb-7">
            <h2 className="text-xl text-foreground sm:text-2xl md:text-3xl">Alle Arbeiten</h2>
            <p className="mt-2 text-muted-foreground">
              {visibleItems.length} {visibleItems.length === 1 ? "Bild" : "Bilder"} in der Auswahl
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Galerie nach Thema filtern">
            <button
              type="button"
              aria-pressed={activeCategory === "alle"}
              onClick={() => selectCategory("alle")}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                activeCategory === "alle"
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-foreground hover:border-primary"
              }`}
            >
              Alle
            </button>
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={activeCategory === category.id}
                onClick={() => selectCategory(category.id)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  activeCategory === category.id
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-foreground hover:border-primary"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {activeCategory !== "alle" && subcategories.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Galerie nach Unterthema filtern">
              {["Alle Unterthemen", ...subcategories].map((subcategory) => {
                const isAll = subcategory === "Alle Unterthemen";
                const selected = isAll ? !activeSubcategory : activeSubcategory === subcategory;
                return (
                  <button
                    key={subcategory}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveSubcategory(isAll ? null : subcategory)}
                    className={`rounded-full px-2.5 py-1.5 text-xs transition-colors sm:px-3 sm:text-sm ${
                      selected
                        ? "bg-foreground text-white"
                        : "bg-white/70 text-foreground hover:bg-white"
                    }`}
                  >
                    {subcategory}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-6 sm:mt-8">
            {visibleItems.length > 0 ? (
              <GalleryGrid
                items={visibleItems}
                category={activeCategory === "alle" ? undefined : activeCategory}
              />
            ) : (
              <div className="rounded-xl bg-white px-6 py-12 text-center">
                <h3 className="text-xl text-foreground">Noch keine Bilder in diesem Thema</h3>
                <p className="mt-2 text-muted-foreground">
                  Neue Schlüsselanhänger ergänzen wir, sobald passende Fotos vorliegen.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
