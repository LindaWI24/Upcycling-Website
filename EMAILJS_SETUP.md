# EmailJS Setup für Kontaktformular

Um das Kontaktformular funktionsfähig zu machen, müssen Sie EmailJS konfigurieren:

## Schritt 1: EmailJS Account erstellen
1. Gehen Sie zu [https://www.emailjs.com/](https://www.emailjs.com/)
2. Erstellen Sie einen kostenlosen Account

## Schritt 2: Email Service verbinden
1. Gehen Sie zu "Email Services" in Ihrem EmailJS Dashboard
2. Fügen Sie einen Email Service hinzu (z.B. Gmail)
3. Notieren Sie die **Service ID**

## Schritt 3: Email Template erstellen
1. Gehen Sie zu "Email Templates"
2. Erstellen Sie ein neues Template
3. Verwenden Sie folgende Variablen im Template:
   - `{{from_name}}` - Name des Absenders
   - `{{from_email}}` - E-Mail des Absenders
   - `{{message}}` - Nachricht
   - `{{to_email}}` - Empfänger (katja.holzheuer@info.de)
4. Notieren Sie die **Template ID**

## Schritt 4: Public Key erhalten
1. Gehen Sie zu "Account" > "General"
2. Notieren Sie Ihren **Public Key**

## Schritt 5: Konfiguration in Contact.tsx einfügen
Öffnen Sie `src/app/components/Contact.tsx` und ersetzen Sie:
- `YOUR_SERVICE_ID` mit Ihrer Service ID
- `YOUR_TEMPLATE_ID` mit Ihrer Template ID
- `YOUR_PUBLIC_KEY` mit Ihrem Public Key

Beispiel:
```typescript
await emailjs.send(
  "service_abc123",      // Ihre Service ID
  "template_xyz789",     // Ihre Template ID
  templateParams,
  "user_qwerty456"       // Ihr Public Key
);
```

## Alternative: Direkter E-Mail Link
Falls Sie EmailJS nicht einrichten möchten, können Besucher Sie auch direkt über den E-Mail-Link kontaktieren:
- E-Mail: katja.holzheuer@info.de
- Telefon: 0152 06706311
