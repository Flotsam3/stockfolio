# Betriebs- und Vertragsnachweise für Stockfolio

Der Betreiber hat die Stockfolio-Konfiguration und den Vertragsstand am 16.12.2026 bestätigt. Diese Übersicht enthält die Zuordnung der Dienste und Nachweise. Vertragskopien, Registerausdrucke und kontobezogene Belege gehören in die private Ablage.

## Stockfolio

| Dienst | Verarbeitung und Standort | Vertragsnachweis und offener Punkt |
| --- | --- | --- |
| MongoDB Atlas, M0 Free | AWS Frankfurt am Main (`eu-central-1`). Die Datenbank enthält Kontodaten wie Name, E-Mail, interne Kennung und Passwort-Hash. Ältere Konten können bis zur Bereinigung noch eine OAuth-Profilbild-URL enthalten. Hinzu kommen Watchlists und Portfolios mit Wertpapiersymbolen, Besitzstatus, Zielen, Notizen und Kennzahlen sowie Unternehmens- und Konjunkturdaten. Automatische Backups sind laut Betreiber nicht konfiguriert. | Der Betreiber hat bestätigt, dass der AVV Bestandteil der MongoDB Cloud Terms of Service ist und die DPF-Zertifizierung geprüft wurde. [Cloud Terms of Service](https://www.mongodb.com/legal/terms-and-conditions/cloud) · [MongoDB-AVV](https://www.mongodb.com/legal/data-processing-agreement) · [DPF-Registereintrag](https://www.dataprivacyframework.gov/participant/5847) |
| Vercel, Hobby | Vercel liefert die Anwendung aus. Die Functions laufen in Washington, D.C., USA (`iad1`). Sie verarbeiten HTTP-Anfragen und je nach Funktion Anmelde-, Konto-, Watchlist- und Portfoliodaten. Die Functions greifen für die Anwendungsdaten auf Atlas in Frankfurt zu. | Die Anwendbarkeit des Vercel-AVV auf den Hobby-Tarif ist ungeklärt. Der Betreiber akzeptiert dieses Risiko vorläufig. [Vercel-Functions-Regionen](https://vercel.com/docs/functions/configuring-functions/region) |

Google und GitHub sind die wählbaren OAuth-Anbieter. Alpha Vantage, Stock Analysis, Finviz und die EZB liefern Marktdaten serverseitig. Je nach Anbieter enthalten die Anfragen etwa Ticker, Börsenkennungen oder Zeiträume. Der Next.js-Bildoptimierer bezieht Länderflaggen über FlagCDN. Yahoo Finance und das MSCI-Dokument sind externe Klickziele. [Fundamentals](../../app/api/fundamentals/route.ts) · [Stock Analysis und Finviz](../../libs/stockAnalysis/fetchStockAnalysis.ts) · [EZB](../../libs/exchangeRates.ts) · [Bildkonfiguration](../../next.config.ts)

## Zentrale Umami-Instanz

Analytics ist für Stockfolio deaktiviert. Für die spätere Anbindung gelten die vorhandenen Nachweise für den zentralen Dienst. Das Exlingua-Vertragsarchiv enthält die Fassungen, die jeweils dokumentierte Vertragskette und die bereits geprüften Registerbelege. Der Zugriff auf dieses Archiv setzt Leserechte für das Exlingua-Repository voraus. [Exlingua-Vertragsarchiv, Stand 16.12.2026](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/compliance/README.md) · [Exlingua-Datenwege für Umami](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/operations/umami-production-release.md#datenübermittlungen)

| Dienst der zentralen Umami-Instanz | Vorhandene Nachweise aus Exlingua |
| --- | --- |
| Netlify, Inc. | Tracker und Empfänger der Analyseanfragen, Functions in Ohio, USA (`cmh`). Archiviert sind der Self-Service-Vertrag vom 04.11.2026 mit Verweis auf den AVV in Abschnitt 6.5, der AVV vom 04.12.2026 und der DPF-Registerauszug für Netlify, Inc. |
| Neon / Databricks | PostgreSQL für Analysedaten in Frankfurt am Main. Archiviert sind das Databricks MCSA vom 20.02.2026, die Neon-Produktbedingungen vom 14.10.2026, der Databricks-AVV (Version 3 vom 21.07.2023) und der DPF-Registerauszug für Databricks, Inc. einschließlich Neon, LLC. |

## Löschung der Stockfolio-Statistiken

Sobald die Erfassung beginnt, hält der Betreiber für die eigene Stockfolio-Website-ID den ältesten Erfassungstag und den ersten Resettermin nach 23 Kalendermonaten fest. Er löscht die gesamte Statistik dieser Website über **Reset Website** in Umami, prüft das Ergebnis und berechnet den nächsten Termin ab dem bestätigten Reset. Für Erfassung, Reset und Prüfung gibt es erst nach einer Freigabe konkrete Termine. Die Höchstfrist von 24 Monaten schließt Neons dokumentiertes Wiederherstellungsfenster von bis zu sechs Stunden ein. Nach einem Restore prüft der Betreiber den ältesten verbleibenden Datenstand und holt bereits ausgeführte Löschungen vor der Wiederanbindung nach. [Exlinguas Löschablauf und Wiederherstellung](https://github.com/vps-stack/exlingua-v4/blob/49f62b9917847cb5756f0f9b985daab86cbd5493/docs/operations/umami-operations.md#neon-backups-und-wiederherstellungen)

## Serverprotokolle

Die App protokolliert unerwartete Serverfehler mit einer festen Vorgangsbezeichnung sowie freigegebenen Fehlerklassen und -codes. NextAuth protokolliert seine serverseitigen Fehlercodes. Normale Zugriffe, Weiterleitungen, erwartete Validierungs- und Konfliktfälle sowie vom Browser weitergeleitete NextAuth-Logs erzeugen dabei keine App-Logzeilen. Portfolio- und Nutzerdaten, Anfragewerte, rohe Fehlermeldungen, Stacktraces und verschachtelte Fehlerobjekte werden aus diesen App-Logs herausgehalten. [Server-Fehlerlogger](../../libs/logServerError.ts) · [Auth-Route](../../app/api/auth/%5B...nextauth%5D/route.ts)

Vercel erfasst eigene Anfragemetadaten, darunter den konkreten Request-Pfad, Status und Request-ID. Damit kann beispielsweise ein Ticker im Pfad `/details/<Ticker>` weiterhin in Plattformlogs erscheinen. Für Runtime Logs im Hobby-Tarif dokumentiert Vercel eine Aufbewahrung von einer Stunde. [Vercel Runtime Logs](https://vercel.com/docs/logs/runtime#limits)

Netlify dokumentiert für die Function Logs des zentralen Umami-Dienstes eine Mindestaufbewahrung von 24 Stunden. Je nach Tarif kann sie länger sein. Eine projektspezifische Höchstfrist ist offen. [Netlify Function Logs](https://docs.netlify.com/build/functions/logs/#log-retention-and-limits)

## Bereinigung alter OAuth-Profilbild-URLs

Die Prüfung ergab, dass die OAuth-Profilbild-URL ausschließlich im bisherigen Authentifizierungspfad vorkam. Stockfolio entfernt `picture` beim Ausstellen und Erneuern von Sitzungs-JWTs. Bereits ausgegebene Cookies werden bei der nächsten regulären Erneuerung ersetzt oder laufen ab. Neue Konten und an den Browser ausgegebene Sessions führen das Profilbildfeld nicht. Die Bereinigung des Altbestands erfolgt separat nach Freigabe. [Auth-Route](../../app/api/auth/%5B...nextauth%5D/route.ts)

Nach Bereitstellung des neuen Auth-Codes die Ziel-Datenbank mit `db.getName()` prüfen und nur die Zahl der betroffenen Dokumente in `users` erfassen. Das Feld `image` wurde nur für OAuth-Profilbild-URLs verwendet.

```javascript
db.getCollection("users").countDocuments({ image: { $exists: true } })
```

Nach ausdrücklicher Freigabe für diese Datenbank das Feld mit `$unset` entfernen. Der Befehl bearbeitet nur Dokumente, in denen `image` vorhanden ist. Anschließend die Zählung wiederholen und Ergebnis sowie Ausführungszeit dokumentieren. Eine weitere Ausführung findet nach erfolgreicher Bereinigung keine Treffer. [MongoDB-Dokumentation zu `$unset`](https://www.mongodb.com/docs/manual/reference/operator/update/unset/)

```javascript
db.getCollection("users").updateMany(
  { image: { $exists: true } },
  { $unset: { image: "" } }
)
```

## Stand der Datenschutzerklärung

Die Verantwortlichenangaben für Impressum und Datenschutzerklärung liegen zentral als erkennbare Platzhalter vor. Der Betreiber ergänzt die endgültigen Angaben anwendungsübergreifend nach Auswahl eines geeigneten Impressum-Dienstleisters. Die konkreten Übermittlungsgarantien und die AVV-Geltung für Vercel Hobby bleiben offen. [Verantwortlichenangaben](../../app/(public)/(legal)/operatorDetails.ts) · [Stockfolio-Datenschutzerklärung](../../app/(public)/(legal)/privacy/page.tsx)
