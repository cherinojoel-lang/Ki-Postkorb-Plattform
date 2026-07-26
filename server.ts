import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "KI-Postkorb Strategie & Team-Dashboard",
    time: new Date().toISOString()
  });
});

// Live AI Document Parsing Endpoint for Demo Simulation
app.post("/api/extract-doc", async (req, res) => {
  try {
    const { documentText } = req.body;
    if (!documentText) {
      return res.status(400).json({ error: "Document text is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback simulated parsing if GEMINI_API_KEY is not configured yet
      return res.json({
        simulated: true,
        extracted: {
          contractNumber: "VER-2026-99120",
          insurer: "Muster Versicherung AG",
          customerName: "Autohaus Schmidt GmbH",
          amount: "890,00 €",
          dueDate: "2026-09-01",
          topic: "Beitragsrechnung Firmenhaftpflicht"
        },
        confidence: 0.95,
        matchedCustomer: "Autohaus Schmidt GmbH (ID #2091)",
        suggestedAction: "Beitragsanpassung prüfen & im MVP speichern. Human-in-the-Loop Freigabe ausstehend.",
        manualProcessingMinutesSaved: 15
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Du bist die KI-Postkorb Extraktions-Engine für deutsche Versicherungsmakler.
Analysiere folgenden Dokumententext und liefere das JSON-Ergebnis exakt mit folgenden Feldern zurück:
- contractNumber: Vertrags- oder Schadennummer
- insurer: Versicherungsgesellschaft
- customerName: Errechneter oder genannter Kundenname
- amount: Geldbetrag falls vorhanden
- dueDate: Stichtag oder Fristdatum YYYY-MM-DD
- topic: Kurze Zusammenfassung des Anliegens
- confidence: Vertrauenswert zwischen 0.80 und 0.99
- suggestedAction: Empfohlene nächste Handlung im Maklerverwaltungsprogramm

Dokumententext:
"""
${documentText}
"""
Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Objekt ohne Markdown-Codeblöcke.`,
    });

    const responseText = response.text || "";
    const cleanJsonText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJsonText);

    res.json({
      simulated: false,
      extracted: parsed,
      confidence: parsed.confidence || 0.95,
      matchedCustomer: `${parsed.customerName || 'Kunde'} (Matching via pgvector)`,
      suggestedAction: parsed.suggestedAction || "Freigabe im Human-in-the-Loop Dashboard",
      manualProcessingMinutesSaved: 12
    });
  } catch (err: any) {
    console.error("Gemini Extraction Error:", err);
    res.json({
      simulated: true,
      errorNote: "Gemini Parsing Error or fallback used.",
      extracted: {
        contractNumber: "POL-771029",
        insurer: "Allianz SE",
        customerName: "Logistik Meier e.K.",
        amount: "1.250,00 €",
        dueDate: "2026-08-30",
        topic: "Schadenmeldung Sturmschaden"
      },
      confidence: 0.92,
      matchedCustomer: "Logistik Meier e.K. (ID #1021)",
      suggestedAction: "Schadenakte im MVP anlegen. Sachbearbeiter zur Durchsicht vorgelegt.",
      manualProcessingMinutesSaved: 18
    });
  }
});

// Dedicated AI Help Assistant Endpoint (KI-Hilfs-Tool)
app.post("/api/assistant", async (req, res) => {
  const question = req.body?.question || '';
  try {
    if (!question) {
      return res.status(400).json({ error: "Frage erforderlich." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        answer: `💡 **KI Hilfs-Tool (Strategie & Governance Antwort):**

Bezüglich deiner Frage: "${question}"

1. **M365 & Orga (Fabrice Hötzel):** Microsoft 365 Tenant, geteilte Mailbox, MS Teams Sync und Revolut Business Pocket für operative Ausgaben (Domain, AWS, M365) sind beschlossen und aktiv.
2. **Technik (DEV):** F1-Score bei 96,4% mit pgvector + PostgreSQL 16. zeitsprung BiPRO API Abstraktion vermeidet BiPRO Eigenentwicklung.
3. **Compliance & Legal (IT-Admin):** AWS Zero Data Retention (ZDR) in Frankfurt sichert § 203 StGB Berufsgeheimnis ab.

📌 **Empfohlene nächste Aktion:** Live-Pipeline Staging Testdokumente mit M365 Backlog abgleichen.`,
        modelUsed: "fallback-demo"
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Du bist das KI Hilfs-Tool (Strategie, Tech & Governance Assistant) für das Gründer-Trio von KI-Postkorb:
- Fabrice Hötzel (Vertrieb, Business & Product)
- Luca Tecce (IT-Admin, Cloud & Compliance)
- Joel Cherino (Entwickler, Backend & AI Tech)

Beantworte folgende Gründerfrage lösungsorientiert, auf Deutsch und in prägnantem Markdown:

Frage:
"${question}"

Projekt-Kontext:
- Fabrice Hötzel hat M365 Org-Tenant, Revolut Business Pocket (1/3 Kostenaufteilung) & Teams beschlossen und verankert.
- Luca Tecce verantwortet AWS ZDR (Frankfurt eu-central-1) für DSGVO & § 203 StGB Konformität sowie das Append-Only Audit Log.
- Joel Cherino leitet die Ingestion Pipeline (FastAPI, pgvector, 96,4% Accuracy, zeitsprung API Integration).
- Pilotpreis: 299 € Setup + 149 €/Monat für Versicherungsmakler (VEMA Pilot-Wedge).`,
    });

    res.json({
      answer: response.text || "Keine Antwort von Gemini generiert.",
      modelUsed: "gemini-3.6-flash"
    });
  } catch (err: any) {
    console.error("Gemini Assistant Error:", err);
    res.json({
      answer: `💡 **KI Hilfs-Tool (Fallback Antworten):**

Bezüglich deiner Anfrage: "${question}"

- **Fabrice Hötzel (Vertrieb & Business):** M365 Tenant, Revolut Pocket & Domain (.de/.ai) wurden erfolgreich eingerichtet.
- **Entwicklung & Compliance:** Ingestion Engine läuft mit 96,4% Genauigkeit und AWS ZDR Frankfurt erfüllt § 203 StGB.`,
      errorNote: err.message
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
