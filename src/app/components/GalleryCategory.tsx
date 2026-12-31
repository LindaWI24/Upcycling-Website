
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  getGalleryItemSubcategory,
  isInGalleryCategory,
  sortGalleryItems,
} from "../data/galleryData";
import { GalleryGrid } from "./GalleryGrid";

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function GalleryCategory() {
  const { category } = useParams();
  const normalizedCategory = category === "engel" ? "engel-baeume" : category;
  const currentCategory = galleryCategories.find((item) => item.id === normalizedCategory);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [mixedImages] = useState(() =>
    shuffleItems(galleryItems.filter((item) => item.category === "bilder")),
  );
  const [mixedDekoItems] = useState(() =>
    shuffleItems(galleryItems.filter((item) => isInGalleryCategory(item, "deko"))),
  );
  const [mixedAngelItems] = useState(() =>
    shuffleItems(galleryItems.filter((item) => item.category === "engel-baeume")),
  );

  useEffect(() => {
    setActiveSubcategory(null);
  }, [normalizedCategory]);

  const categoryItems = currentCategory
    ? currentCategory.id === "bilder"
      ? mixedImages
      : currentCategory.id === "deko"
        ? mixedDekoItems
        : currentCategory.id === "engel-baeume"
          ? mixedAngelItems
        : galleryItems.filter((item) => isInGalleryCategory(item, currentCategory.id))
    : [];
  const subcategories = currentCategory
    ? Array.from(
        new Set(categoryItems.map((item) => getGalleryItemSubcategory(item, currentCategory.id))),
      )
    : [];
  const visibleItems = activeSubcategory
    ? sortGalleryItems(categoryItems.filter(
        (item) =>
          currentCategory &&
          getGalleryItemSubcategory(item, currentCategory.id) === activeSubcategory,
      ))
    : categoryItems;

  if (!currentCategory) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-foreground">Kategorie nicht gefunden</h1>
          <Link
            to="/galerie"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90"
          >
            Zurück zur Galerie
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-4 md:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/galerie"
            className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Zurück
          </Link>
          <h1 className="text-2xl text-white sm:text-3xl md:text-4xl">
            {currentCategory.name}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">{currentCategory.description}</p>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {subcategories.length > 1 && (
            <div className="mb-5 flex flex-wrap gap-2 sm:mb-7" role="group" aria-label={`${currentCategory.name} nach Unterthema filtern`}>
              {["Alle", ...subcategories].map((subcategory) => {
                const isAll = subcategory === "Alle";
                const selected = isAll ? !activeSubcategory : activeSubcategory === subcategory;
                return (
                  <button
                    key={subcategory}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveSubcategory(isAll ? null : subcategory)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                      selected
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-white text-foreground hover:border-primary"
                    }`}
                  >
                    {subcategory}
                  </button>
                );
              })}
            </div>
          )}
          {visibleItems.length > 0 ? (
            <GalleryGrid items={visibleItems} category={currentCategory.id} />
          ) : (
            <div className="rounded-xl bg-muted px-6 py-12 text-center">
              <h2 className="text-xl text-foreground">Noch keine Bilder in diesem Thema</h2>
              <p className="mt-2 text-muted-foreground">
                Neue Schlüsselanhänger ergänzen wir, sobald passende Fotos vorliegen.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-muted py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-2xl text-foreground sm:mb-6 sm:text-3xl">
            Interessiert an einem Stück?
          </h2>
          <p className="mb-6 text-base text-muted-foreground sm:mb-8 sm:text-lg">
            Alle unsere Werke sind handgefertigt und einzigartig. Kontaktieren Sie uns
            gerne für weitere Informationen oder individuelle Anfragen.
          </p>
          <Link
            to="/kontakt"
            className="inline-block rounded-lg bg-primary px-6 py-3 text-white shadow-lg transition-all duration-300 hover:bg-opacity-90 hover:scale-105 hover:shadow-2xl sm:px-8 sm:py-4"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </div>
  );
}
