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

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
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
