
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function GalleryCategory() {
  const { category } = useParams();

  const categoryData: Record<string, { name: string; images: string[] }> = {
    schmuck: {
      name: "Schmuck",
      images: [
        "/images/Kette (1).jpg",
        "/images/Kette (2).jpg",
        "/images/Kette (3).jpg",
        "/images/Ohrringe_Welle_orange.jpg",
        "/images/Kette (4).jpg",
        "/images/Kette (5).jpg",
        "/images/Kugelreif.jpeg",
        "/images/Ohrringe_Welle_lachs.jpg",
        "/images/Kette (6).jpg",
        "/images/Kette (7).jpg",
        "/images/Ohrringe_Welle_türkis.jpg",
        "/images/Kette (8).jpg",
        "/images/Kettenanhänger.jpeg",
        "/images/Kette (9).jpg",
        "/images/Ohrringe_Welle_rostbraun.jpg",
        "/images/Kette (10).jpg",
        "/images/Kette (11).jpg",
        "/images/Kette (12).jpg",
        "/images/Kette (13).jpg",
        "/images/Kette (14).jpg",
      ],
    },
    bilder: {
      name: "Bilder",
      images: [
        "/images/IMG_0450.JPEG",
        "/images/IMG_0451.JPEG",
        "/images/IMG_0449.JPEG",
        "/images/IMG_0445.JPEG",
        "/images/IMG_0443.JPEG",
        "/images/IMG_0441.JPEG",
        "/images/IMG_0439.JPEG",
        "/images/IMG_0437.JPEG",
        "/images/IMG_0435.JPEG",
        "/images/IMG_0433.JPEG",
        "/images/IMG_0428.JPEG",
        "/images/IMG_0426.JPEG",
        "/images/IMG_0424.JPEG",
        "/images/IMG_0421.JPEG",
        "/images/IMG_0417.JPEG",
        "/images/IMG_0415.JPEG",
        "/images/IMG_0453.JPEG",
        "/images/IMG_0457.JPEG",
      ],
    },
    deko: {
      name: "Deko",
      images: [
        "/images/IMG_0455.JPEG",
        "/images/Deko (1).jpg",
        "/images/IMG_0456.JPEG",
        "/images/Deko (2).jpg",
        "/images/IMG_0459.JPEG",
        "/images/Deko (3).jpg",
        "/images/IMG_0461.JPEG",
        "/images/Deko (4).jpg",
        "/images/IMG_0463.JPEG",
        "/images/Deko (5).jpg",
        "/images/Deko (6).jpg",
        "/images/Deko (7).jpg",
        "/images/Deko (8).jpg",
        "/images/Deko (9).jpg",
        "/images/Deko (10).jpg",
      ],
    },
    engel: {
      name: "Engel",
      images: [
        "/images/Engel (1).JPEG",
        "/images/Engel Fliegend (1).JPEG",
        "/images/Engel (2).JPEG",
        "/images/Engel (3).JPEG",
        "/images/Engel Fliegend (2).JPEG",
        "/images/Engel (4).JPEG",
        "/images/Engel Fliegend (3).JPEG",
        "/images/Engel (5).JPEG",
        "/images/Engel Fliegend (4).JPEG",
        "/images/Engel (6).JPEG",
        "/images/Engel Fliegend (5).JPEG",
        "/images/Engel Fliegend (6).JPEG",
        
      ],
    },
  };

  const currentCategory = category ? categoryData[category] : null;

  // Bilder die gedreht werden sollen (pro Kategorie, mit Rotationsgrad)
  const rotationsByCategory: Record<string, Record<number, number>> = {
    schmuck: { 0: 90, 1: 270, 2: 90, 4: 90, 5: 270, 8: 90, 17: 90, 18: 90, 19: 90 },
    bilder: {},
    deko: { 1: 90, 3: 90, 5: 90, 7: 90 },
    engel: {},
  };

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
          <h1 className="text-3xl md:text-4xl text-white">
            {currentCategory.name}
          </h1>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCategory.images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={image}
                  alt={`${currentCategory.name} Werk ${index + 1}`}
                  style={rotationsByCategory[category!]?.[index] ? { transform: `rotate(${rotationsByCategory[category!]?.[index]}deg)` } : {}}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                  <p className="text-white p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {currentCategory.name} #{index + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-6 text-foreground">
            Interessiert an einem Stück?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Alle unsere Werke sind handgefertigt und einzigartig. Kontaktieren Sie uns
            gerne für weitere Informationen oder individuelle Anfragen.
          </p>
          <Link
            to="/kontakt"
            className="inline-block px-8 py-4 bg-primary text-white rounded-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </div>
  );
}
