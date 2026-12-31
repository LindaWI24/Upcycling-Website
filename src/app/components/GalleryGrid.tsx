import { getGalleryItemSubcategory, type GalleryCategoryId, type GalleryItem } from "../data/galleryData";
import { optimizedImageSource } from "../utils/optimizedImageSource";

interface GalleryGridProps {
  items: GalleryItem[];
  category?: GalleryCategoryId;
}

export function GalleryGrid({ items, category }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6">
      {items.map((item) => (
        <figure
          key={item.id}
          className="group overflow-hidden rounded-lg bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl"
        >
          <div className="aspect-square overflow-hidden bg-muted">
            <img
              src={optimizedImageSource(item.src)}
              alt={item.title}
              loading="lazy"
              style={{
                objectPosition: item.objectPosition,
                ...(item.rotation ? { transform: `rotate(${item.rotation}deg)` } : {}),
              }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <figcaption className="flex min-w-0 flex-col items-start gap-2 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:p-4">
            <span className="min-w-0 break-words text-sm text-foreground sm:text-base">
              {item.title}
            </span>
            <span className="max-w-full break-words rounded-full bg-muted px-2 py-1 text-[10px] leading-tight text-muted-foreground sm:shrink-0 sm:px-3 sm:text-xs">
              {getGalleryItemSubcategory(item, category)}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
