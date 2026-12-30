export function Privacy() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-4 md:py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl text-white">Datenschutzerklärung</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl mb-4 text-foreground">1. Verantwortliche Stelle</h2>
            <p className="text-muted-foreground mb-6">
              <strong>Katja Holzheuer</strong><br />
              Auf der Breite 28<br />
              89129 Langenau<br />
              E-Mail: katja@holzheuer.info<br />
              Telefon: 0152 06706311
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">2. Datenerfassung auf dieser Website</h2>
            <h3 className="text-xl mb-3 text-foreground">Welche Daten werden erfasst?</h3>
            <p className="text-muted-foreground mb-6">
              Auf dieser Website werden Daten nur über das Kontaktformular erfasst. Diese umfassen:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
              <li>Ihren Namen</li>
              <li>Ihre E-Mail-Adresse</li>
              <li>Ihre Nachricht</li>
            </ul>

            <h3 className="text-xl mb-3 text-foreground">Wofür werden diese Daten verwendet?</h3>
            <p className="text-muted-foreground mb-6">
              Die über das Kontaktformular übermittelten Daten werden ausschließlich dazu verwendet,
              um Ihre Anfrage zu bearbeiten und Sie zu beantworten. Die Daten werden nicht
              gespeichert und nicht an Dritte weitergegeben.
            </p>

            <h3 className="text-xl mb-3 text-foreground">Wie lange werden Daten gespeichert?</h3>
            <p className="text-muted-foreground mb-6">
              Die durch das Kontaktformular erfassten Daten werden nach Beantwortung Ihrer Anfrage
              gelöscht, sofern eine weitere Kommunikation nicht erforderlich ist.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">3. Cookies und Tracking</h2>
            <p className="text-muted-foreground mb-6">
              Diese Website nutzt keine Cookies und kein Tracking. Es findet keine Erfassung von
              technischen Daten oder Nutzerverhalten statt.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">4. WhatsApp</h2>
            <p className="text-muted-foreground mb-6">
              Diese Website enthält einen WhatsApp-Button zur Kontaktaufnahme. Wenn Sie auf den Button klicken, werden Sie zu WhatsApp weitergeleitet. Für die Datenverarbeitung durch WhatsApp ist deren Datenschutzerklärung maßgeblich. Wir haben keinen Einfluss auf die Datenverarbeitung durch WhatsApp.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">5. Social Media Links</h2>
            <p className="text-muted-foreground mb-6">
              Diese Website enthält Links zu unseren Social-Media-Profilen auf Instagram und
              Facebook. Diese sind einfache Hyperlinks. Wir nutzen keine Tracking-Pixel oder
              Widgets von Social-Media-Plattformen. Wenn Sie auf diese Links klicken, werden Sie
              auf die externe Seite weitergeleitet. Für die Datenverarbeitung durch diese
              Plattformen ist deren Datenschutzerklärung maßgeblich.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">6. Ihre Rechte</h2>
            <p className="text-muted-foreground mb-6">
              Sie haben jederzeit das Recht:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
              <li>
                <strong>Auskunft:</strong> Sie können Auskunft über Ihre gespeicherten
                personenbezogenen Daten verlangen
              </li>
              <li>
                <strong>Berichtigung:</strong> Sie können die Berichtigung unrichtiger Daten
                verlangen
              </li>
              <li>
                <strong>Löschung:</strong> Sie können die Löschung Ihrer Daten verlangen
              </li>
              <li>
                <strong>Einschränkung:</strong> Sie können die Einschränkung der Verarbeitung
                verlangen
              </li>
            </ul>
            <p className="text-muted-foreground mb-6">
              Um diese Rechte geltend zu machen, kontaktieren Sie uns bitte unter:{" "}
              <strong>katja@holzheuer.info</strong>
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">7. Externes Hosting</h2>
            <p className="text-muted-foreground mb-6">
              Diese Website wird gehostet von einem externen Anbieter. Die dabei anfallenden
              technischen Zugriffsdaten (IP-Adressen, Browser-Informationen, etc.) werden von unserem
              Hosting-Anbieter verarbeitet. Weitere Informationen finden Sie in der Datenschutzerklärung
              des Hosting-Anbieters.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">8. Änderungen dieser Datenschutzerklärung</h2>
            <p className="text-muted-foreground mb-6">
              Wir behalten uns vor, diese Datenschutzerklärung jederzeit anzupassen, um sie an
              geänderte Gesetze oder bei Änderungen unserer Website und Services aktuell zu halten.
              Die aktuelle Fassung wird immer auf dieser Seite veröffentlicht.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">8. Kontakt zum Datenschutz</h2>
            <p className="text-muted-foreground mb-6">
              Bei Fragen zum Datenschutz kontaktieren Sie uns bitte unter:<br />
              <strong>katja@holzheuer.info</strong>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}