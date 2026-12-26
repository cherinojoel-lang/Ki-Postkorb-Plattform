# Ki-Postkorb-Plattform

Strategie- und Team-Dashboard des Gründerteams für das geplante Produkt KI-Postkorb (React, Vite, Express; Export aus Google AI Studio). Es ist nicht das Produkt selbst.

Stand: letzte Änderung am Hauptzweig 2026-07-26, Befehle geprüft am 2026-12-26 (Bun 1.4, Node 22). Das Repo ist öffentlich.

## Befehle

```bash
bun install --frozen-lockfile        # einziges Lockfile ist bun.lock
bun run lint                         # nur Typprüfung (tsc --noEmit)
bun run build                        # Oberfläche und Server nach dist/
bun run dev                          # http://localhost:3000, vorher Grenzen lesen
NODE_ENV=production bun run start    # gebaute Fassung; ohne NODE_ENV startet der Vite-Modus
curl localhost:3000/api/health       # Funktionsprüfung ohne Firestore und Gemini
```

Tests gibt es nicht. Die Typprüfung ist schwach: `strict` ist aus und `@types/react` fehlt, ein grüner Lauf belegt also wenig.

## Architektur

- `server.ts` ist ein einziger Express-Prozess für API und Oberfläche (Port 3000 fest eingetragen).
- Ohne `GEMINI_API_KEY` liefern `/api/assistant` und `/api/extract-doc` feste Beispielantworten. Auch bei einem Gemini-Fehler kommt HTTP 200 mit Beispieldaten; echte Ergebnisse erkennt man an `simulated: false` bzw. `modelUsed: gemini-…`.
- Datenvorrang bei Roadmap, Chat und Notizen: Firestore vor `localStorage` vor Startwerten. Änderungen an `ROADMAP_PHASES` in `src/data/strategyData.ts` oder an `INITIAL_*` in `TeamChatNotes.tsx` bleiben deshalb unsichtbar, sobald dort Daten liegen.
- Kanban und Rechner leben nur im Arbeitsspeicher und sind nach dem Neuladen zurückgesetzt.
- Aussagen in der Oberfläche zu AWS, PostgreSQL/pgvector, FastAPI oder 96,4 % Genauigkeit sind fester Text. Nichts davon ist in diesem Repo umgesetzt oder gemessen.
- Rollen und Teamkontext stehen mehrfach: `server.ts` (Prompt und Ersatzantworten), `AiHelpAssistantModal.tsx`, `strategyData.ts`, `TeamChatNotes.tsx`. Änderungen überall nachziehen.

## Konventionen

- Eine Komponente je Reiter in `src/components/`, Umschaltung über `activeTab` in `src/App.tsx`, kein Router.
- Den HMR-Block in `vite.config.ts` nicht ändern, AI Studio steuert ihn über `DISABLE_HMR`.

## Grenzen (nur mit Freigabe)

- App im Browser öffnen oder automatisiert bedienen: Auch lokal ist die echte Firestore-Datenbank aus `firebase-applet-config.json` verbunden, einen Emulator gibt es nicht. Häkchen in der Roadmap, Chat-Nachrichten und Notizen werden sofort dort gespeichert.
- `firestore.rules` ändern oder veröffentlichen, Firebase-Projekt umstellen.
- Keine echten Kunden-, Vertrags- oder Zugangsdaten in die App eintragen.
- Keine Schlüssel, echten Kundendokumente oder weiteren Personendaten in dieses öffentliche Repo. `GEMINI_API_KEY` nur als Umgebungsvariable.
