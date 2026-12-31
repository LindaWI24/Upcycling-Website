import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { optimizedImageSource } from "../utils/optimizedImageSource";

export function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: "info";
    message: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = `Kontaktanfrage von ${name}`;
    const body = [
      `Name: ${name}`,
      `Telefonnummer: ${phone}`,
      `E-Mail-Adresse: ${email}`,
      "",
      "Nachricht:",
      message,
    ].join("\r\n");

    setSubmissionStatus({
      type: "info",
      message:
        "Dein E-Mail-Programm sollte sich jetzt öffnen. Prüfe dort die Nachricht und sende sie ab.",
    });
    window.location.href =
      `mailto:katja@holzheuer.info?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary py-6 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl text-white sm:text-3xl md:text-4xl">Kontakt</h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-6 sm:py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Contact Info */}
            <div className="w-full">
              <h2 className="mb-3 text-xl text-foreground sm:mb-6 sm:text-3xl">
                Kontaktinformationen
              </h2>
              <p className="mb-4 text-sm text-muted-foreground sm:mb-8 sm:text-base">
                Schreib uns gern bei Fragen zu unseren handgefertigten Produkten.
              </p>

              <div className="mb-5 grid grid-cols-2 gap-3 sm:mb-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
                <div className="flex min-w-0 flex-col items-start gap-2 rounded-xl bg-muted/50 p-3 group sm:items-center sm:gap-3 sm:p-4 sm:text-center lg:flex-row lg:items-center lg:text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg sm:h-10 sm:w-10">
                    <Mail className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-0.5 text-sm text-foreground sm:mb-1 sm:text-base">E-Mail</h3>
                    <a
                      href="mailto:katja@holzheuer.info"
                      className="break-all text-xs text-muted-foreground transition-colors duration-300 hover:text-primary sm:text-sm"
                    >
                      katja@holzheuer.info
                    </a>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col items-start gap-2 rounded-xl bg-muted/50 p-3 group sm:items-center sm:gap-3 sm:p-4 sm:text-center lg:flex-row lg:items-center lg:text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg sm:h-10 sm:w-10">
                    <Phone className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="mb-0.5 text-sm text-foreground sm:mb-1 sm:text-base">Telefon</h3>
                    <a
                      href="tel:015206706311"
                      className="text-xs text-muted-foreground transition-colors duration-300 hover:text-primary sm:text-sm"
                    >
                      0152 06706311
                    </a>
                  </div>
                </div>

                <div className="col-span-2 flex min-w-0 items-center gap-2 rounded-xl bg-muted/50 p-3 group sm:col-span-1 sm:flex-col sm:gap-3 sm:p-4 sm:text-center lg:col-span-1 lg:flex-row lg:items-center lg:text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg sm:h-10 sm:w-10">
                    <MapPin className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-0.5 text-sm text-foreground sm:mb-1 sm:text-base">Anschrift</h3>
                    <p className="text-xs leading-snug text-muted-foreground sm:text-sm">
                      Katja Holzheuer<br />
                      Auf der Breite 28<br />
                      89129 Langenau<br />
                      Deutschland
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-2xl bg-muted p-4 sm:p-8">
                <h2 className="mb-2 text-xl text-foreground sm:text-3xl">
                  Schreib uns eine Nachricht
                </h2>
                <p className="mb-4 text-sm text-muted-foreground sm:mb-6 sm:text-base">
                  Wir freuen uns auf deine Anfrage.
                </p>

                <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    <label className="block text-sm text-foreground">
                      Name
                      <input
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={120}
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                    <label className="block text-sm text-foreground">
                      Telefonnummer
                      <input
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        maxLength={40}
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                  </div>

                  <label className="block text-sm text-foreground">
                    E-Mail-Adresse
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      className="mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>

                  <label className="block text-sm text-foreground">
                    Was möchtest du anfragen?
                    <textarea
                      name="message"
                      rows={4}
                      required
                      maxLength={2000}
                      className="mt-1.5 w-full resize-y rounded-lg border border-border bg-white px-3 py-2.5 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Beim Absenden öffnet sich dein E-Mail-Programm mit den Angaben. Dort kannst du
                    die Nachricht prüfen und selbst versenden. Mehr dazu in der{" "}
                    <a
                      href="/datenschutz"
                      className="underline underline-offset-2 hover:text-primary"
                    >
                      Datenschutzerklärung
                    </a>
                    .
                  </p>

                  {submissionStatus && (
                    <p
                      className="rounded-lg bg-primary/10 p-3 text-sm text-foreground"
                      role="status"
                    >
                      {submissionStatus.message}{" "}
                      <a
                        className="font-medium underline underline-offset-2"
                        href="mailto:katja@holzheuer.info"
                      >
                        Direkt per E-Mail schreiben
                      </a>
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary/90 sm:w-auto"
                  >
                    E-Mail-Programm öffnen
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 w-full max-w-[20rem] overflow-hidden rounded-2xl shadow-lg sm:mt-8 sm:max-w-lg">
            <img
              src={optimizedImageSource("/images/Skifahren.jpeg")}
              alt="Katja und Linda beim Skifahren"
              loading="lazy"
              className="aspect-video w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-muted py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 text-xl text-foreground sm:mb-6 sm:text-3xl">
            Häufig gestellte Fragen
          </h2>
          <div className="grid grid-cols-1 gap-4 text-left sm:gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6 md:hover:scale-105">
              <h3 className="mb-2 text-sm text-foreground sm:mb-3 sm:text-base">
                Sind die Produkte individuell anpassbar?
              </h3>
              <p className="text-sm text-muted-foreground sm:text-base">
                Ja! Wir fertigen gerne individuelle Stücke nach Ihren Wünschen an.
                Kontaktieren Sie uns mit Ihren Vorstellungen.
              </p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6 md:hover:scale-105">
              <h3 className="mb-2 text-sm text-foreground sm:mb-3 sm:text-base">
                Wie lange dauert die Anfertigung?
              </h3>
              <p className="text-sm text-muted-foreground sm:text-base">
                Die Fertigungszeit variiert je nach Produkt. Bei individuellen Anfragen
                besprechen wir den Zeitrahmen persönlich mit Ihnen.
              </p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6 md:hover:scale-105">
              <h3 className="mb-2 text-sm text-foreground sm:mb-3 sm:text-base">
                Bieten Sie Versand an?
              </h3>
              <p className="text-sm text-muted-foreground sm:text-base">
                Ja, wir versenden deutschlandweit. Die Versandkosten werden individuell
                berechnet.
              </p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6 md:hover:scale-105">
              <h3 className="mb-2 text-sm text-foreground sm:mb-3 sm:text-base">
                Kann ich die Produkte vor Ort ansehen?
              </h3>
              <p className="text-sm text-muted-foreground sm:text-base">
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
