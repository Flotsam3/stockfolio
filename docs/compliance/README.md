# Betriebs- und Vertragsnachweise für Stockfolio

Der Betreiber hat die Stockfolio-Konfiguration und den Vertragsstand am 16.12.2026 bestätigt. Diese Übersicht enthält die Zuordnung der Dienste und Nachweise. Vertragskopien, Registerausdrucke und kontobezogene Belege gehören in die private Ablage.

## Stockfolio

| Dienst | Verarbeitung und Standort | Vertragsnachweis und offener Punkt |
| --- | --- | --- |
| MongoDB Atlas, M0 Free | AWS Frankfurt am Main (`eu-central-1`). Die Datenbank enthält Kontodaten wie Name, E-Mail, interne Kennung und Passwort-Hash. Die Bereinigung alter OAuth-Profilbild-URLs wurde am 16.12.2026 abgeschlossen. Hinzu kommen Watchlists und Portfolios mit Wertpapiersymbolen, Besitzstatus, Zielen, Notizen und Kennzahlen sowie Unternehmens- und Konjunkturdaten. Automatische Backups sind laut Betreiber nicht konfiguriert. | Der Betreiber hat bestätigt, dass der AVV Bestandteil der MongoDB Cloud Terms of Service ist und die DPF-Zertifizierung geprüft wurde. [Cloud Terms of Service](https://www.mongodb.com/legal/terms-and-conditions/cloud) · [MongoDB-AVV](https://www.mongodb.com/legal/data-processing-agreement) · [DPF-Registereintrag](https://www.dataprivacyframework.gov/participant/5847) |
| Vercel, Hobby | Vercel liefert die Anwendung aus. Die Functions laufen in Washington, D.C., USA (`iad1`). Sie verarbeiten HTTP-Anfragen und je nach Funktion Anmelde-, Konto-, Watchlist- und Portfoliodaten. Die Functions greifen für die Anwendungsdaten auf Atlas in Frankfurt zu. | Die Anwendbarkeit des Vercel-AVV auf den Hobby-Tarif ist ungeklärt. Der Betreiber akzeptiert dieses Risiko vorläufig. [Vercel-Functions-Regionen](https://vercel.com/docs/functions/configuring-functions/region) |

Google und GitHub sind die wählbaren OAuth-Anbieter. Alpha Vantage, Stock Analysis, Finviz und die EZB liefern Marktdaten serverseitig. Je nach Anbieter enthalten die Anfragen etwa Ticker, Börsenkennungen oder Zeiträume. Der Next.js-Bildoptimierer bezieht Länderflaggen über FlagCDN. Yahoo Finance und das MSCI-Dokument sind externe Klickziele. [Fundamentals](../../app/api/fundamentals/route.ts) · [Stock Analysis und Finviz](../../libs/stockAnalysis/fetchStockAnalysis.ts) · [EZB](../../libs/exchangeRates.ts) · [Bildkonfiguration](../../next.config.ts)

## Zentrale Umami-Instanz

Stockfolio nutzt die zentrale Umami-Instanz mit einem eigenen Website-Eintrag für `stockfolio.ewg-online.de`. Das Exlingua-Vertragsarchiv enthält die Fassungen, die dokumentierte Vertragskette und die bereits geprüften Registerbelege für diesen zentralen Dienst. Der Zugriff auf das Archiv setzt Leserechte für das Exlingua-Repository voraus. [Exlingua-Vertragsarchiv, Stand 16.12.2026](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/compliance/README.md) · [Exlingua-Datenwege für Umami](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/operations/umami-production-release.md#datenübermittlungen)

| Dienst der zentralen Umami-Instanz | Vorhandene Nachweise aus Exlingua |
| --- | --- |
| Netlify, Inc. | Tracker und Empfänger der Analyseanfragen, Functions in Ohio, USA (`cmh`). Archiviert sind der Self-Service-Vertrag vom 04.11.2026 mit Verweis auf den AVV in Abschnitt 6.5, der AVV vom 04.12.2026 und der DPF-Registerauszug für Netlify, Inc. |
| Neon / Databricks | PostgreSQL für Analysedaten in Frankfurt am Main. Archiviert sind das Databricks MCSA vom 20.02.2026, die Neon-Produktbedingungen vom 14.10.2026, der Databricks-AVV (Version 3 vom 21.07.2023) und der DPF-Registerauszug für Databricks, Inc. einschließlich Neon, LLC. |

### Produktiver Betrieb und Tests

Der Betreiber hat `NEXT_PUBLIC_UMAMI_ENABLED=true` und `NEXT_PUBLIC_UMAMI_WEBSITE_ID` mit der ID des eigenen Stockfolio-Eintrags ausschließlich in der Vercel-Umgebung **Production** eingerichtet und das erfolgreiche Redeployment bestätigt. Die produktive Erfassung begann am **16.12.2026**. Der Tracker erfasst Seitenaufrufe erst nach Einwilligung.

**Produktivtests des Betreibers**

| Fall auf `stockfolio.ewg-online.de` | Bestätigtes Ergebnis |
| --- | --- |
| Aufruf ohne Einwilligung und Aufruf nach Ablehnung | Keine Erfassung. |
| Aufruf nach Zustimmung | Der Seitenaufruf wurde erfasst. |
| Widerruf in den Datenschutzeinstellungen | Weitere Aufrufe wurden nicht erfasst. |
| Seitenaufruf eines Wertpapierdetails mit Einwilligung | Umami erfasste den neutralisierten Pfad `/details` ohne Wertpapiersymbol. |

**Automatisierte Tests**

Die Playwright-Suite (`npm run test:consent`) prüft Einwilligung, Ablehnung, tabübergreifenden Widerruf und den neutralisierten Payload in einem lokalen Build mit synthetischer Konfiguration. Sie fängt alle Umami-Anfragen ab. [Browser-Testfälle](../../tests/browser/consent.spec.mjs)

## Löschung der Stockfolio-Statistiken

Der erste manuelle Reset der Stockfolio-Statistiken ist für den **16.11.2028** vorgesehen, 23 Kalendermonate nach Erfassungsbeginn am 16.12.2026. Der Betreiber setzt die gesamte Statistik des Stockfolio-Website-Eintrags über **Reset Website** in Umami zurück, prüft das Ergebnis und berechnet den nächsten Termin 23 Kalendermonate ab dem bestätigten Reset.

Die Höchstfrist von **24 Monaten** schließt Neons dokumentiertes Wiederherstellungsfenster von bis zu sechs Stunden ein. Nach einem Restore prüft der Betreiber den ältesten verbleibenden Datenstand und holt bereits ausgeführte Löschungen vor der Wiederanbindung nach. [Exlinguas Löschablauf und Wiederherstellung](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/operations/umami-operations.md#neon-backups-und-wiederherstellungen)

## Serverprotokolle

Die App protokolliert unerwartete Serverfehler mit einer festen Vorgangsbezeichnung sowie freigegebenen Fehlerklassen und -codes. NextAuth protokolliert seine serverseitigen Fehlercodes. Normale Zugriffe, Weiterleitungen, erwartete Validierungs- und Konfliktfälle sowie vom Browser weitergeleitete NextAuth-Logs erzeugen dabei keine App-Logzeilen. Portfolio- und Nutzerdaten, Anfragewerte, rohe Fehlermeldungen, Stacktraces und verschachtelte Fehlerobjekte werden aus diesen App-Logs herausgehalten. [Server-Fehlerlogger](../../libs/logServerError.ts) · [Auth-Route](../../app/api/auth/%5B...nextauth%5D/route.ts)

Vercel erfasst eigene Anfragemetadaten, darunter den konkreten Request-Pfad, Status und Request-ID. Damit kann beispielsweise ein Ticker im Pfad `/details/<Ticker>` weiterhin in Plattformlogs erscheinen. Für Runtime Logs im Hobby-Tarif dokumentiert Vercel eine Aufbewahrung von einer Stunde. [Vercel Runtime Logs](https://vercel.com/docs/logs/runtime#limits)

Netlify dokumentiert für die Function Logs des zentralen Umami-Dienstes eine Mindestaufbewahrung von 24 Stunden. Je nach Tarif kann sie länger sein. Eine projektspezifische Höchstfrist ist offen. [Netlify Function Logs](https://docs.netlify.com/build/functions/logs/#log-retention-and-limits)

## Bereinigung alter OAuth-Profilbild-URLs

Der Betreiber hat am **16.12.2026** in der produktiven MongoDB-Sammlung `users` **ein** Benutzerdokument mit einer alten OAuth-Profilbild-URL gefunden und das Feld `image` mit `$unset` entfernt. Die anschließende Kontrolle auf vorhandene `image`-Felder ergab **null Treffer**.

Stockfolio entfernt `picture` beim Ausstellen und Erneuern von Sitzungs-JWTs. Bereits ausgegebene Cookies werden bei der nächsten regulären Erneuerung ersetzt oder laufen ab. Neue Konten und an den Browser ausgegebene Sessions führen das Profilbildfeld nicht. [Auth-Route](../../app/api/auth/%5B...nextauth%5D/route.ts)

Der Bereinigungsnachweis verwendet die Anzahl der Dokumente mit dem Alt-Feld als Kontrollwert vor und nach dem Eingriff. [MongoDB-Dokumentation zu `$unset`](https://www.mongodb.com/docs/manual/reference/operator/update/unset/)

```javascript
db.getCollection("users").countDocuments({ image: { $exists: true } })
```

Der vorbereitete Update-Ausdruck beschränkt die Änderung auf `users.image`.

```javascript
db.getCollection("users").updateMany(
  { image: { $exists: true } },
  { $unset: { image: "" } }
)
```

## Stand der Datenschutzerklärung

Impressum und Datenschutzerklärung beziehen die Verantwortlichenangaben und Kontaktdaten aus derselben Datei. Name, Anschrift, Land, E-Mail und Telefonnummer bleiben dort als erkennbare Platzhalter offen. Die Auswahl eines Impressum-Dienstleisters steht aus. Danach ergänzt der Betreiber die endgültigen Angaben anwendungsübergreifend. Die konkreten Übermittlungsgarantien und die Anwendbarkeit des Vercel-AVV im Hobby-Tarif bleiben offen. Der Betreiber akzeptiert die dokumentierte Unsicherheit vorläufig. [Verantwortlichenangaben](../../app/(public)/(legal)/operatorDetails.ts) · [Stockfolio-Datenschutzerklärung](../../app/(public)/(legal)/privacy/page.tsx)
