import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export function Gallery() {
  const categories = [
    {
      id: "schmuck",
      name: "Schmuck",
      description: "Einzigartige Ohrringe, Ketten und Armbänder aus Kaffeekapseln",
      image: "/images/Kettenanhänger.jpeg",
      count: 15,
    },
    {
      id: "bilder",
      name: "Bilder",
      description: "Kunstvolle Wandbilder und Kunstwerke",
      image: "/images/IMG_0450.JPEG",
      count: 17,
    },
    {
      id: "deko",
      name: "Deko",
      description: "Dekorative Objekte für Ihr Zuhause",
      image: "/images/IMG_0459.JPEG",
      count: 18,
    },
    {
      id: "engel",
      name: "Engel",
      description: "Handgefertigte Engel-Dekorationen",
      image: "/images/Engel (1).JPEG",
      count: 10,
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-4 md:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl text-white">Galerie</h1>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/galerie/${category.id}`}
                className="group"
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.1}s backwards`
                }}
              >
                <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/80 transition-colors duration-500"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-[-4px] transition-transform duration-300">
                      <h2 className="text-3xl text-white">
                        {category.name}
                      </h2>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-primary text-white rounded-full group-hover:bg-opacity-90 group-hover:scale-110 transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-foreground">
            Unsere Arbeiten im Detail
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { src: "/images/ArbeitimDetail (1).JPEG", alt: "Arbeit im Detail - 1" },
              { src: "/images/ArbeitimDetail (2).JPEG", alt: "Arbeit im Detail - 2" },
              { src: "/images/ArbeitimDetail (3).JPEG", alt: "Arbeit im Detail - 3" },
              { src: "/images/ArbeitimDetail (4).JPEG", alt: "Arbeit im Detail - 4" },
              { src: "/images/ArbeitimDetail (5).JPEG", alt: "Arbeit im Detail - 5" },
              { src: "/images/ArbeitimDetail (6).JPEG", alt: "Arbeit im Detail - 6" },
              { src: "/images/ArbeitimDetail (8).JPEG", alt: "Arbeit im Detail - 8" },
              { src: "/images/ArbeitimDetail (9).JPEG", alt: "Arbeit im Detail - 9" },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                  <p className="text-white p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
