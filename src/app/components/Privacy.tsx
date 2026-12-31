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
              Wenn Sie das Kontaktformular nutzen, wird eine E-Mail mit den von Ihnen eingegebenen
              Angaben vorbereitet. Dazu gehören:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
              <li>Ihren Namen</li>
              <li>Ihre Telefonnummer</li>
              <li>Ihre E-Mail-Adresse</li>
              <li>Ihre Nachricht</li>
            </ul>

            <h3 className="text-xl mb-3 text-foreground">Wofür werden diese Daten verwendet?</h3>
            <p className="text-muted-foreground mb-6">
              Das Formular öffnet Ihr E-Mail-Programm. Die Website übermittelt und speichert die
              eingegebenen Daten nicht selbst. Wenn Sie die vorbereitete E-Mail absenden, wird sie
              über Ihren E-Mail-Anbieter an <strong>katja@holzheuer.info</strong> gesendet und
              ausschließlich zur Bearbeitung Ihrer Anfrage verwendet. Für die Verarbeitung durch
              Ihren E-Mail-Anbieter gilt dessen Datenschutzerklärung.
            </p>

            <h3 className="text-xl mb-3 text-foreground">Wie lange werden Daten gespeichert?</h3>
            <p className="text-muted-foreground mb-6">
              Die Website speichert keine Formulardaten. Eine von Ihnen abgesendete E-Mail wird im
              Postfach zur Bearbeitung Ihrer Anfrage aufbewahrt und anschließend gelöscht, sofern
              keine gesetzlichen Aufbewahrungspflichten bestehen.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">3. Cookies und Tracking</h2>
            <p className="text-muted-foreground mb-6">
              Diese Website setzt keine eigenen Cookies und keine Analyse- oder Tracking-Tools ein.
              Technische Zugriffsdaten, die für das Hosting verarbeitet werden, sind in Abschnitt 7
              beschrieben.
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
              Diese Website wird bei der STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin,
              gehostet. Beim Aufruf der Website verarbeitet STRATO technische Zugriffsdaten, etwa
              IP-Adresse, Browser- und Geräteinformationen sowie Angaben zu den angeforderten
              Inhalten, um das Hosting bereitzustellen und den sicheren Betrieb zu unterstützen.
              Weitere Informationen zur Datenverarbeitung finden Sie in den{" "}
              <a
                href="https://www.strato.de/datenschutz/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-primary"
              >
                Datenschutzhinweisen von STRATO
              </a>
              . Die konkrete Speicherdauer richtet sich nach den Hostingbedingungen und der
              Verarbeitung durch STRATO.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">8. Änderungen dieser Datenschutzerklärung</h2>
            <p className="text-muted-foreground mb-6">
              Wir behalten uns vor, diese Datenschutzerklärung jederzeit anzupassen, um sie an
              geänderte Gesetze oder bei Änderungen unserer Website und Services aktuell zu halten.
              Die aktuelle Fassung wird immer auf dieser Seite veröffentlicht.
            </p>

            <h2 className="text-2xl mb-4 text-foreground mt-8">9. Kontakt zum Datenschutz</h2>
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