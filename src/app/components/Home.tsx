import { Link } from "react-router";
import { Heart, Recycle, Sparkles, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { optimizedImageSource } from "../utils/optimizedImageSource";

const EVENTS = [
  {
    id: 1,
    name: "LaMeTa",
    date: new Date(2026, 4, 10, 23, 59, 59), // 10. Mai 2026 23:59:59
    displayDate: "9. – 10. Mai 2026",
    location: "Im alten Schwenk, Langestr. 2, 89129 Langenau",
  },
  {
    id: 2,
    name: "Rosenmarkt",
    date: new Date(2026, 5, 6, 23, 59, 59), // 6. Juni 2026 23:59:59
    displayDate: "6. Juni 2026",
    location: "Jettingen-Scheppach, 89343",
  },
  {
    id: 3,
    name: "Wege zur Kunst",
    date: new Date(2026, 6, 26, 23, 59, 59), // 26. Juli 2026 23:59:59
    displayDate: "26. Juli 2026",
    location: "Heldenfingen, 89547",
  },
];

export function Home() {
  const [activeEvents, setActiveEvents] = useState(EVENTS);

  useEffect(() => {
    const updateEvents = () => {
      const now = new Date();
      const filtered = EVENTS.filter((event) => event.date > now);
      setActiveEvents(filtered);
    };

    updateEvents();
    const interval = setInterval(updateEvents, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[430px] sm:h-[85vh] sm:min-h-[620px] max-h-[900px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={optimizedImageSource("/images/jesper-brouwers-ioxmlrwJPBI-unsplash.jpg")}
            alt="Bunte Kaffeekapseln"
            loading="eager"
            className="m-0 block h-full w-full object-cover object-[center_30%] p-0 md:object-center"
            style={{ transform: "scale(1.0)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40 sm:from-black/40 sm:via-black/30 sm:to-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative min-h-[430px] sm:min-h-0 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 gap-4 sm:gap-6 pt-16 sm:pt-0">
          {/* Logo with blurred background */}
          <div className="animate-fade-in px-2 sm:px-6 py-2 sm:py-4 rounded-2xl backdrop-blur-md flex items-center justify-center" style={{ backgroundColor: 'rgba(221, 238, 219, 0.4)' }}>
            <img
              src="/images/Logo_1_Schriftzug_kleiner-2.png"
              alt="Upcycling by Katja Holzheuer"
              className="w-40 sm:w-72 md:w-[500px] h-auto drop-shadow-lg"
            />
          </div>

          {/* Tagline */}
          <p className="text-base sm:text-lg md:text-2xl text-black font-semibold max-w-2xl mx-auto text-center drop-shadow-lg animate-fade-in-delay px-4 sm:px-6 py-3 rounded-xl backdrop-blur-md" style={{ backgroundColor: 'rgba(221, 238, 219, 0.4)' }}>
            Einzigartige Kunstwerke aus upgecycelten Kaffeekapseln seit 2014
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-10 sm:py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-center mb-8 sm:mb-12 text-foreground">
            Unsere Werte
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
            <div className="flex items-center gap-4 bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-primary/10 shadow-sm text-left md:flex-col md:text-center md:hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 bg-primary rounded-2xl flex items-center justify-center md:mx-auto md:mb-4">
                <Recycle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl mb-1 md:mb-3 text-foreground">Nachhaltigkeit</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Wir geben Kaffeekapseln ein zweites Leben und schützen so unsere Umwelt.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-primary/10 shadow-sm text-left md:flex-col md:text-center md:hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 bg-primary rounded-2xl flex items-center justify-center md:mx-auto md:mb-4">
                <Heart className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl mb-1 md:mb-3 text-foreground">Leidenschaft</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Seit 2014 kreieren wir mit Liebe zum Detail einzigartige Kunstwerke.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 sm:p-6 lg:p-8 rounded-2xl border border-primary/10 shadow-sm text-left md:flex-col md:text-center md:hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 bg-primary rounded-2xl flex items-center justify-center md:mx-auto md:mb-4">
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl mb-1 md:mb-3 text-foreground">Einzigartigkeit</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Jedes Stück ist ein Unikat, handgefertigt mit viel Kreativität.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-center mb-8 sm:mb-12 text-foreground">
            Kommende Termine
          </h2>
          {activeEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
              {activeEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-muted p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border-l-4 border-primary"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {event.name}
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        <strong>{event.displayDate}</strong>
                      </p>
                      <div className="flex items-start gap-2 text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <p>{event.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-base sm:text-lg">
              Aktuell keine anstehenden Termine. Schaut bald wieder vorbei!
            </p>
          )}
        </div>
      </section>

      {/* About Section - Katja & Linda */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
            <div className="flex justify-center">
              <img
                src={optimizedImageSource("/images/KatjaLinda.jpeg")}
                alt="Katja und Linda "
                loading="lazy"
                className="w-52 sm:w-64 aspect-[3/4] object-cover object-center rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 text-foreground">
                Das sind wir
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-3 sm:mb-4">
                Wir sind Katja und Linda Holzheuer – ein Mutter-Tochter-Team
                mit einer gemeinsamen Leidenschaft für kreatives Upcycling.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground mb-3 sm:mb-4">
                Seit 2014 verwandeln wir gebrauchte Kaffeekapseln in einzigartige
                Kunstwerke. Was ursprünglich als Projekt zur Unterstützung der Grundschule begann,
                hat sich zu unserem kreativen Hobby entwickelt.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground">
                Jedes Schmuckstück, jedes Bild und jede Dekoration wird von uns mit Liebe
                zum Detail handgefertigt und ist ein Unikat.
              </p>
            </div>
          </div>

          {/* Origin Story */}
          <div className="bg-muted p-4 sm:p-8 md:p-12 rounded-2xl mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6 text-foreground text-center">
              Wie alles begann
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center max-w-6xl mx-auto">
              <div className="flex flex-col gap-4 sm:gap-8">
                <p className="text-base sm:text-lg text-muted-foreground">
                  Im Jahr 2014 suchten wir nach einer kreativen Möglichkeit, Geld für die
                  Grundschule zu sammeln. Die Idee, aus Kaffeekapseln Kunstwerke
                  zu schaffen, war geboren.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Was als einfache Geldsammelaktion startete, entwickelte sich schnell zu
                  etwas Größerem. Die bunten Kapseln boten unendliche kreative Möglichkeiten,
                  und wir entdeckten unsere Freude am Gestalten und Erschaffen.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Heute, über 12 Jahre später, sind wir stolz darauf, mit unseren Werken
                  nicht nur Freude zu bereiten, sondern auch einen Beitrag zum Umweltschutz
                  zu leisten, indem wir Materialien wiederverwenden.
                </p>
              </div>
              <div className="flex flex-col gap-5 sm:gap-8">
                {/* Bild 2014 */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg w-full max-w-[13rem] sm:max-w-xs mx-auto">
                  <img
                    src={optimizedImageSource("/images/Zeitung.jpeg")}
                    alt="Katja und Linda bei der Arbeit"
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                  <span className="absolute bottom-2 right-2 bg-primary text-white text-xs px-3 py-1 rounded-full shadow-lg">2014</span>
                </div>
                {/* Bild 2016 (Werkstatt) */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg w-full max-w-[13rem] sm:max-w-xs mx-auto">
                  <img
                    src={optimizedImageSource("/images/Wekstatt.jpeg")}
                    alt="Werkstatt von Katja und Linda"
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                  <span className="absolute bottom-2 right-2 bg-primary text-white text-xs px-3 py-1 rounded-full shadow-lg">2016</span>
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl mb-6 sm:mb-8 text-foreground text-center">
              Unser Prozess
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
              <div className="flex items-start gap-4 text-left md:flex-col md:items-center md:text-center group">
                <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 bg-primary rounded-2xl md:rounded-full flex items-center justify-center mb-1 md:mb-4 text-white text-xl sm:text-2xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  1
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 sm:mb-3 text-foreground">
                    Sammeln
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Wir sammeln gebrauchte Kaffeekapseln in verschiedenen Farben
                    und Größen.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-left md:flex-col md:items-center md:text-center group">
                <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 bg-primary rounded-2xl md:rounded-full flex items-center justify-center mb-1 md:mb-4 text-white text-xl sm:text-2xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  2
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 sm:mb-3 text-foreground">
                    Kreieren
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Mit viel Kreativität und handwerklichem Geschick entstehen einzigartige
                    Designs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-left md:flex-col md:items-center md:text-center group">
                <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 bg-primary rounded-2xl md:rounded-full flex items-center justify-center mb-1 md:mb-4 text-white text-xl sm:text-2xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  3
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl mb-1 sm:mb-3 text-foreground">
                    Vollenden
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    Jedes Stück wird sorgfältig fertiggestellt und wird zum individuellen
                    Kunstwerk.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-primary/25 py-10 sm:py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl mb-6 sm:mb-8 text-foreground text-center">
            Unsere Arbeiten im Detail
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-5">
            {[
              { number: 1, alt: "Kaffeekapseln und Schmuckteile bei der Verarbeitung" },
              { number: 2, alt: "Perlen und Werkzeuge für die Schmuckherstellung" },
              { number: 3, alt: "Aufbereitete Kaffeekapselränder" },
              { number: 4, alt: "Blaue Kaffeekapseln" },
              { number: 5, alt: "Grüne Kaffeekapseln" },
              { number: 6, alt: "Gefaltete Kaffeekapseln in verschiedenen Farben" },
              { number: 8, alt: "Wellenförmige Schmuckteile aus Kaffeekapseln" },
              { number: 9, alt: "Schmetterlinge aus Kaffeekapseln" },
            ].map(({ number, alt }) => (
              <div
                key={number}
                className="aspect-square overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={optimizedImageSource(`/images/ArbeitimDetail (${number}).JPEG`)}
                  alt={alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-24 overflow-hidden">
        {/* Decorative Background Image */}
        <div className="absolute inset-0">
          <img
            src={optimizedImageSource("/images/declan-sun-qOUPuNFtqmQ-unsplash.jpg")}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        {/* White Overlay for better text readability */}
        <div className="absolute inset-0 bg-white/60"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 text-foreground font-bold">
            Interessiert an unseren Kunstwerken?
          </h2>
          <p className="text-sm sm:text-xl mb-6 sm:mb-8 text-muted-foreground">
            Kontaktieren Sie uns für individuelle Anfragen oder besuchen Sie unsere Galerie.
          </p>
          <Link
            to="/kontakt"
            className="inline-block px-8 py-4 bg-primary text-black rounded-lg hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl font-semibold"
          >
            Jetzt Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </div>
  );
}
