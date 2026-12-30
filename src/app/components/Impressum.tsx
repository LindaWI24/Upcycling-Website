export function Impressum() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-4 md:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl text-white">Impressum</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl mb-4 text-foreground">Angaben</h2>
            <p className="text-muted-foreground mb-6">
              <strong>Katja Holzheuer</strong><br />
              Kleingewerbe nach § 19 UStG<br />
              Auf der Breite 28<br />
              89129 Langenau<br />
              Deutschland
            </p>
            <p className="text-muted-foreground mb-6 text-sm">
              Hinweis gemäß § 19 UStG: Es wird keine Umsatzsteuer erhoben und ausgewiesen.<br />
              Rechtsform: Einzelunternehmen (Kleingewerbe)
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">Kontaktdaten</h2>
            <p className="text-muted-foreground mb-6">
              <strong>Telefon:</strong> 0152 06706311<br />
              <strong>E-Mail:</strong> katja@holzheuer.info<br />
              <strong>WhatsApp:</strong> 0152 06706311
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">
              Verantwortlich für den Inhalt
            </h2>
            <p className="text-muted-foreground mb-6">
              Katja Holzheuer (nach § 55 Abs. 2 RStV)<br />
              Auf der Breite 28<br />
              89129 Langenau
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">Haftungsausschluss</h2>
            <p className="text-muted-foreground mb-4">
              <strong>Haftung für Inhalte:</strong><br />
              Die Inhalte unserer Website wurden sorgfältig erstellt. Wir übernehmen jedoch keine
              Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten
              Inhalte.
            </p>
            <p className="text-muted-foreground mb-6">
              <strong>Haftung für Links:</strong><br />
              Unser Angebot enthält Links zu externen Websites. Wir haben keinen Einfluss auf deren
              Inhalte und übernehmen daher keine Haftung für diese fremden Inhalte.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">Urheberrecht</h2>
            <p className="text-muted-foreground mb-6">
              Die auf dieser Website dargestellten Inhalte und Werke unterliegen dem deutschen
              Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und Verwertung außerhalb der
              Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des Autors oder
              Rechteinhabers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
             