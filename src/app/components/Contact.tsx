import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-4 md:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl text-white">Kontakt</h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            {/* Contact Info */}
            <div className="max-w-4xl mx-auto w-full">
              <h2 className="text-3xl mb-6 text-foreground text-center">
                Kontaktinformationen
              </h2>
              <p className="text-muted-foreground mb-8 text-center">
                Sie können uns auf verschiedene Wege erreichen. Wir sind gerne für Sie da und beantworten gerne Ihre Fragen zu unseren handgefertigten Produkten.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="flex flex-col items-center text-center gap-4 group">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-foreground">E-Mail</h3>
                    <a
                      href="mailto:katja@holzheuer.info"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      katja@holzheuer.info
                    </a>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center gap-4 group">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-foreground">Telefon</h3>
                    <a
                      href="tel:015206706311"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      0152 06706311
                    </a>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center gap-4 group">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-foreground">Anschrift</h3>
                    <p className="text-muted-foreground">
                      Katja Holzheuer<br />
                      Auf der Breite 28<br />
                      89129 Langenau<br />
                      Deutschland
                    </p>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group max-w-2xl mx-auto">
                <img
                  src="/images/Skifahren.jpeg"
                  alt="Wir"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: 'center center' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-6 text-foreground">
            Häufig gestellte Fragen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h3 className="mb-3 text-foreground">
                Sind die Produkte individuell anpassbar?
              </h3>
              <p className="text-muted-foreground">
                Ja! Wir fertigen gerne individuelle Stücke nach Ihren Wünschen an.
                Kontaktieren Sie uns mit Ihren Vorstellungen.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h3 className="mb-3 text-foreground">
                Wie lange dauert die Anfertigung?
              </h3>
              <p className="text-muted-foreground">
                Die Fertigungszeit variiert je nach Produkt. Bei individuellen Anfragen
                besprechen wir den Zeitrahmen persönlich mit Ihnen.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h3 className="mb-3 text-foreground">
                Bieten Sie Versand an?
              </h3>
              <p className="text-muted-foreground">
                Ja, wir versenden deutschlandweit. Die Versandkosten werden individuell
                berechnet.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <h3 className="mb-3 text-foreground">
                Kann ich die Produkte vor Ort ansehen?
              </h3>
              <p className="text-muted-foreground">
                Gerne können Sie nach Terminvereinbarung unsere Werke persönlich
                begutachten. Kontaktieren Sie uns dafür einfach.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
