import { FounderRole, RoadmapPhase, KanbanCard, PipelineDocument, MultiplierNet, ComplianceRule } from '../types';

export const FOUNDER_ROLES = [
  {
    id: 'developer' as FounderRole,
    name: 'Joel Cherino (DEV & AI Tech)',
    title: 'Rolle 1: Backend, KI-Pipeline & Integrations (Joel Cherino)',
    color: 'bg-blue-600',
    badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    borderColor: 'border-blue-500',
    avatarIcon: 'Code2',
    focusArea: 'FastAPI, PostgreSQL + pgvector, Claude (AWS Bedrock eu-central-1), Human-in-the-Loop Next.js Dashboard, MVP Konnektoren.',
    topPriority7Days: [
      'FastAPI + PostgreSQL Baseline-Setup mit pgvector Extension aufsetzen',
      'Abstraktionsschicht für KI-Modelle (LLM Gateway) schreiben',
      'Erste 5-8 Makler-Kernvorfälle (Beitragsrechnung, Schaden, Kündigung) definieren',
      'IMAP/Graph Email-Parser & Anhangs-Extraktor als Async Celery Task einrichten'
    ]
  },
  {
    id: 'admin' as FounderRole,
    name: 'Luca Tecce (IT-Admin & Compliance)',
    title: 'Rolle 2: Cloud Infrastructure, Security & StGB Compliance (Luca Tecce)',
    color: 'bg-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    borderColor: 'border-emerald-500',
    avatarIcon: 'ShieldCheck',
    focusArea: 'AWS ZDR (Zero Data Retention), EU-Frankfurt Hosting (Fly.io/AWS), Append-Only Audit Log, § 203 StGB & § 62a StBerG Verträge.',
    topPriority7Days: [
      'AWS Bedrock "Zero Data Retention" (ZDR) Modus über Support-Ticket erzwingen',
      'Fly.io App-Container in Frankfurt (eu-central-1) mit Sentry-Monitoring bereitstellen',
      'Unveränderliches Append-Only Audit-Log DB-Schema für Rechtssicherheit entwerfen',
      'Vertragsentwurf nach § 62a StBerG ("Sonstige mitwirkende Personen") finalisieren'
    ]
  },
  {
    id: 'sales' as FounderRole,
    name: 'Fabrice Hötzel (Vertrieb & Business)',
    title: 'Rolle 3: Multiplikatoren, Pilot-Akquise & Unit Economics (Fabrice Hötzel)',
    color: 'bg-amber-600',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    borderColor: 'border-amber-500',
    avatarIcon: 'TrendingUp',
    focusArea: 'M365 Tenant & Revolut Pocket Setup, 5-10 Pilot-Maklerbüros, Referenz-Cases, Rahmenverträge mit Maklerpools (VEMA, Fonds Finanz), SaaS Pricing.',
    topPriority7Days: [
      'Microsoft 365 Tenant, geteilte E-Mails & Revolut Business Pocket finalisieren',
      '5-10 Pilot-Maklerbüros für Phase 1 mit echten Test-Postfächern gewinnen',
      'Reale anonymisierte Beispieldokumente zur Prompt-Kalibrierung einsammeln',
      'Setup-Gebühren-Modell & Onboarding-Pitch für Pilotphase ausarbeiten'
    ]
  }
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 1,
    title: 'Phase 1: Pilot Makler',
    timeframe: 'Wochen 1–6',
    targetMrr: '0 € (Fokus auf PMF & Genauigkeit)',
    focus: 'E-Mail-Postfächer (IMAP/Microsoft Graph), PDF-Anhänge, KI-Klassifizierung & Human-in-the-Loop Dashboard.',
    rolesTasks: {
      developer: [
        'FastAPI/Postgres Grundgerüst mit pgvector',
        'Extraktion der ersten 5-8 Makler-Kernvorfälle',
        'Next.js Human-in-the-Loop Freigabe-UI'
      ],
      admin: [
        'AWS ZDR Konfiguration in Frankfurt',
        'Sentry & Monitoring auf Fly.io',
        'Append-Only Audit-Log Integration'
      ],
      sales: [
        'Gewinnung von 5-10 Pilotbüros',
        'Einrichtung der Test-Postfächer',
        'Wöchentliches Feedback & Schema-Kuration'
      ]
    },
    gateName: 'Gate Beta (Ende Woche 4)',
    gateDescription: 'Harte Genauigkeitsmetrik der KI-Klassifizierung vor Freigabe für Bezahlkunden.',
    gateCriteria: [
      { id: 'g1_1', text: 'Macro-F1-Score der Dokumenten-Klassifizierung > 90%', completed: false },
      { id: 'g1_2', text: 'Sichere "Unknown"-Klasse fängt unklare Fälle zuverlässig ab', completed: false },
      { id: 'g1_3', text: 'Audit-Log speichert jeden Ingestion- & Freigabeschritt ab', completed: false },
      { id: 'g1_4', text: 'Setup-Zeit pro Maklerbüro unter 2 Stunden', completed: false }
    ]
  },
  {
    id: 2,
    title: 'Phase 2: BiPRO & Commercial Launch',
    timeframe: 'Monate 2–4',
    targetMrr: '~3.000 € (ca. 18-20 Büros)',
    focus: 'Anbindung von BiPRO 430 über Aggregator (zeitsprung), Fristen-Engine, Erstes Bezahl-SaaS Onboarding.',
    rolesTasks: {
      developer: [
        'Kalibrierung der Konfidenzschwellen',
        'Erste Version der Fristen-Engine (Stichtagserkennung)',
        'Anbindung der zeitsprung REST-API'
      ],
      admin: [
        'BiPRO Aggregator Konnektivität prüfen',
        'Failover & Async Task Retry Queues aufbauen',
        'Sicherheitsaudit der Mandantentrennung'
      ],
      sales: [
        'Pilotkunden in zahlende Verträge konvertieren',
        'Setup-Gebühr (z.B. 299 €) zur Liquiditätssicherung durchsetzen',
        'Erste detaillierte Case Study erstellen'
      ]
    },
    gateName: 'Gate Pilot (Ende Monat 4)',
    gateDescription: 'Systemnachweis unter realer Volllast ohne kritische Fristversäumnisse.',
    gateCriteria: [
      { id: 'g2_1', text: 'Mindestens 1.000 reale Vorgänge ohne Fristversäumnis verarbeitet', completed: false },
      { id: 'g2_2', text: 'Ziel-MRR von ~3.000 € durch zahlende Kunden erreicht', completed: false },
      { id: 'g2_3', text: 'Zeitersparnis pro Maklerbüro nachweislich > 2 Stunden/Tag', completed: false }
    ]
  },
  {
    id: 3,
    title: 'Phase 3: Pool-Skalierung & MVP-Anbindung',
    timeframe: 'Monate 4–8',
    targetMrr: '8.000 € – 15.000 € MRR',
    focus: 'Rahmenvertrag mit Maklerpool (VEMA eG), Rückschreibung in Maklerverwaltungsprogramme (MVPs).',
    rolesTasks: {
      developer: [
        'Generische Rückschreib-Schnittstellen für MVPs',
        'Beta-Version für automatisierten Courtage-Abgleich',
        'High-Throughput Async Processing'
      ],
      admin: [
        'Pentest-Vorbereitung für Pool-Sicherheitsprüfungen',
        'Migration-Path zu AWS ECS definieren',
        'Multi-Tenant Data Isolation Verifikation'
      ],
      sales: [
        'Abschluss Rahmenvertrag mit VEMA / Fonds Finanz',
        'Standardisiertes Self-Service Onboarding',
        'Listung in Pool-Partnermarktplätzen'
      ]
    },
    gateName: 'Gate Scale (Ende Monat 8)',
    gateDescription: 'Nachweis der Vertriebsskalierung über Multiplikatoren.',
    gateCriteria: [
      { id: 'g3_1', text: 'MRR im Bereich 8.000 € - 15.000 € stabil erreicht', completed: false },
      { id: 'g3_2', text: 'Monthly Churn Rate dauerhaft < 3%', completed: false },
      { id: 'g3_3', text: 'Erster Pool-Rahmenvertrag aktiv unterzeichnet', completed: false }
    ]
  },
  {
    id: 4,
    title: 'Phase 4: Vertikal 2 – Steuerkanzleien',
    timeframe: 'Monate 9–14',
    targetMrr: '40.000 € MRR (kumuliert)',
    focus: 'Kanzleigeschäft (Steuerberater), § 203 StGB Zero Data Retention, DATEV-Sandbox Integration.',
    rolesTasks: {
      developer: [
        'Anpassung der Vorfalls-Bibliothek für Steuerbelege & Bescheide',
        'DATEV-Übergabe Konnektoren entwickeln',
        'DATEV Sandboxing & Limit-Handling'
      ],
      admin: [
        'Formaler § 62a StBerG Vertragsstandard mit Kanzleien',
        'Audit der Zero Data Retention (ZDR) Nachweisdokumente',
        'Penetrationstest nach ISO 27001 Kriterien'
      ],
      sales: [
        'Ansprache Kanzleiverbände (ETL-Gruppe, HSP Steuer)',
        'DATEV Marktplatz Bewerbung vorbereiten',
        'Webinare zu § 203 StGB konformer KI-Nutzung'
      ]
    },
    gateName: 'Gate DATEV (Ende Monat 14)',
    gateDescription: 'Offizielle Freigabe durch das DATEV-Developerportal.',
    gateCriteria: [
      { id: 'g4_1', text: 'Technische Zertifizierung im DATEV Developerportal abgeschlossen', completed: false },
      { id: 'g4_2', text: 'Kumulierter MRR über 40.000 € erreicht', completed: false },
      { id: 'g4_3', text: 'Mindestens 15 Referenz-Kanzleien aktiv angebunden', completed: false }
    ]
  },
  {
    id: 5,
    title: 'Phase 5: Plattform-Betrieb & Expansion',
    timeframe: 'ab Monat 15',
    targetMrr: '100.000 €+ MRR',
    focus: 'DATEV-Marktplatz Listung, White-Label für Großvertriebe, Drittes Vertikal (z.B. Hausverwaltungen).',
    rolesTasks: {
      developer: ['Auto-Tuning Prompts & fine-tuned Open-Weight Models (Mistral)'],
      admin: ['Vollautomatisierte DevSecOps & Zero-Downtime Deployments'],
      sales: ['White-Label Rahmenverträge & Internationalisierung CH/AT']
    },
    gateName: 'Gate Platform',
    gateDescription: 'Vollautomatisierter Skalierungsbetrieb.',
    gateCriteria: [
      { id: 'g5_1', text: 'CAC stabil unter 300 € pro Kunde', completed: false },
      { id: 'g5_2', text: 'Über 100 zahlende Kanzleien + 300 Maklerbetriebe', completed: false }
    ]
  }
];

export const INITIAL_KANBAN_CARDS: KanbanCard[] = [
  {
    id: 'card-1',
    title: 'FastAPI & pgvector Baseline Setup',
    role: 'developer',
    goal: 'Lauffähiges Backend mit PostgreSQL und Vektorsuch-Erweiterung für Fuzzy Customer Matching.',
    nextStep: 'Docker Compose File für lokale Entwicklung und Migration-Script für pgvector deployen.',
    visibleFor: 'Alle Teammitglieder',
    dependencies: 'Keine',
    status: 'in_progress',
    updatedAt: 'Heute 09:30',
    handoffNotes: 'Verwendet PostgreSQL 16 mit pgvector. Table `customers` speichert Vector Embeddings für Firmennamen und Vertragsnummern.'
  },
  {
    id: 'card-2',
    title: 'AWS Bedrock ZDR Modus aktivieren',
    role: 'admin',
    goal: 'Garantieren, dass keine Prompts/Outputs bei AWS verbleiben (Compliance nach DSGVO / §203 StGB).',
    nextStep: 'AWS Enterprise Support Ticket öffnen und Zero Data Retention für Claude Sonnet/Haiku in eu-central-1 erzwingen.',
    visibleFor: 'Alle Teammitglieder',
    dependencies: 'AWS Account Setup',
    status: 'in_progress',
    updatedAt: 'Heute 10:15',
    handoffNotes: 'Ticket-ID #882914 eingereicht. AWS Bestätigung für Region Frankfurt wird erwartet.'
  },
  {
    id: 'card-3',
    title: '5 Pilot-Maklerbüros akquirieren',
    role: 'sales',
    goal: 'Echte Nutzer mit realen Postfächern für Phase 1 Testlauf gewinnen.',
    nextStep: '10 persönliche Kontakte im Maklerumfeld anrufen und Test-Vereinbarung mit Setup-Rabatt anbieten.',
    visibleFor: 'Alle Teammitglieder',
    dependencies: 'Keine',
    status: 'in_progress',
    updatedAt: 'Gestern 16:45',
    handoffNotes: '3 Zusagen bereits erhalten (Maklerbüro Müller, KVS Finanz, Assekuranz Nord). 2 weitere Gespräche morgen.'
  },
  {
    id: 'card-4',
    title: 'Vorfalls-Schema Entwürfe via Claude-Web UI',
    role: 'sales',
    goal: 'JSON-Schemas für die häufigsten 5 Dokumententypen vorbereiten, um Entwicklerzeit zu sparen.',
    nextStep: 'Anonymisierte Muster-Policen in Claude laden und JSON-Extraktionsschema generieren.',
    visibleFor: 'Programmierer',
    dependencies: 'Musterdokumente von Piloten',
    status: 'done',
    updatedAt: 'Gestern 14:00',
    handoffNotes: 'JSON Schema für Beitragsrechnung und Schadenmeldung liegt im Ordner /docs/schemas.'
  },
  {
    id: 'card-5',
    title: 'Fly.io Staging Environment in Frankfurt',
    role: 'admin',
    goal: 'Sicheres europäisches Staging Deployment aufsetzen.',
    nextStep: 'fly.toml mit Region fra (Frankfurt am Main) erstellen und Environment Variables einpflegen.',
    visibleFor: 'Programmierer',
    dependencies: 'FastAPI Baseline Code',
    status: 'backlog',
    updatedAt: 'Heute 08:00'
  },
  {
    id: 'card-6',
    title: 'zeitsprung BiPRO Aggregator REST API Review',
    role: 'developer',
    goal: 'Evaluierung der zeitsprung API Endpunkte für automatischen BiPRO 430 Postkorb-Abruf.',
    nextStep: 'Postman Collection importieren und Sandbox Credentials testen.',
    visibleFor: 'IT-Admin',
    dependencies: 'zeitsprung API Key',
    status: 'backlog',
    updatedAt: 'Vor 2 Tagen'
  }
];

export const SAMPLE_PIPELINE_DOCUMENTS: PipelineDocument[] = [
  {
    id: 'doc-101',
    title: 'Beitragsanpassung KFZ-Flotte 2026',
    sender: 'Allianz Versicherungs-AG (BiPRO 430)',
    docType: 'Beitragsrechnung / Anpassung',
    receivedDate: 'Heute, 08:14 Uhr',
    rawText: 'Sehr geehrte Damen und Herren, für den Vertrag Nr. ALL-8839201-KFZ ändert sich der Jahresbeitrag ab 01.01.2026 auf 1.480,50 €. Einspruchsfrist beträgt 4 Wochen ab Zugang.',
    extractedData: {
      contractNumber: 'ALL-8839201-KFZ',
      insurer: 'Allianz Versicherungs-AG',
      customerName: 'Spedition TransportGmbH',
      amount: '1.480,50 €',
      dueDate: '2026-08-25',
      topic: 'Beitragsanpassung'
    },
    confidence: 0.96,
    matchedCustomer: 'Spedition TransportGmbH (Kunden-ID #4401)',
    suggestedAction: 'Beitragsänderung im MVP aktualisieren. Infomail an Kunden vorbereiten.',
    status: 'review_needed',
    isFrist: true,
    manualProcessingMinutesSaved: 12
  },
  {
    id: 'doc-102',
    title: 'Schadenmeldung Sturmschaden Dach',
    sender: 'kunden-service@schmidt-bau.de',
    docType: 'Schadenmeldung',
    receivedDate: 'Heute, 09:02 Uhr',
    rawText: 'Guten Tag, gestern Nacht hat der Sturm Ziegel von unserem Lagerhallendach geweht. Vertrag ARAG Gebäude VR-99201. Geschätzter Schaden: ca. 4.500 €.',
    extractedData: {
      contractNumber: 'VR-99201',
      insurer: 'ARAG SE',
      customerName: 'Schmidt Bauunternehmung GmbH',
      amount: '4.500,00 €',
      dueDate: 'Sofort',
      topic: 'Sturmschaden Gebäude'
    },
    confidence: 0.94,
    matchedCustomer: 'Schmidt Bauunternehmung GmbH (Kunden-ID #1092)',
    suggestedAction: 'Schadenakte anlegen & Formulardaten direkt an ARAG Schaden-Portal übermitteln.',
    status: 'drafted',
    isFrist: true,
    manualProcessingMinutesSaved: 25
  },
  {
    id: 'doc-103',
    title: 'Kündigungsbestätigung Haftpflicht',
    sender: 'Axa Versicherung AG',
    docType: 'Kündigungsbestätigung',
    receivedDate: 'Gestern, 16:40 Uhr',
    rawText: 'Wir bestätigen die Kündigung des Vertrages AX-339102 zum Ablauf am 30.11.2026.',
    extractedData: {
      contractNumber: 'AX-339102',
      insurer: 'Axa Versicherung AG',
      customerName: 'Dr. Martin Weber',
      dueDate: '2026-11-30',
      topic: 'Vertragskündigung Bestätigung'
    },
    confidence: 0.98,
    matchedCustomer: 'Dr. Martin Weber (Kunden-ID #8820)',
    suggestedAction: 'Vertragsstatus im MVP auf "Gekündigt zum 30.11.2026" setzen. Folge-Angebot terminieren.',
    status: 'approved',
    isFrist: false,
    manualProcessingMinutesSaved: 8
  }
];

export const MULTIPLIER_NETWORKS: MultiplierNet[] = [
  {
    name: 'Fonds Finanz',
    category: 'Maklerpool',
    partners: '31.000+ Vertriebspartner',
    revenue: '341,2 Mio. € (2024)',
    strategicValue: 'Größter deutscher Maklerpool. Listung im Partnermarktplatz öffnet Türen zu tausenden Büros.',
    focusPhase: 'Phase 3 (Monat 6)'
  },
  {
    name: 'blau direkt',
    category: 'Maklerpool',
    partners: '10.000+ Makler',
    revenue: '251,3 Mio. € (2024)',
    strategicValue: 'Hochgradig technologieaffin. Starke Schnittstellen-Affinität für direkte Workflow-Integration.',
    focusPhase: 'Phase 3 (Monat 7)'
  },
  {
    name: 'VEMA eG',
    category: 'Genossenschaft',
    partners: '4.761 Maklerhäuser (35.000+ Nutzer)',
    revenue: '45,43 Mio. € (2024)',
    strategicValue: 'Makler-Genossenschaft mit eigener zentraler VEMA-Postbox. Ein einziger Konnektor erreicht 4.700+ Büros!',
    focusPhase: 'Phase 3 (Monat 5 - Top-Prio)'
  },
  {
    name: 'ETL-Gruppe',
    category: 'Kanzleiverbund',
    partners: '950+ Kanzleien (1.500+ Steuerberater)',
    revenue: 'Marktführer Kanzleien',
    strategicValue: 'Betreut über 300.000 Mandanten. Gigantischer Hebel für die Phase 4 Kanzlei-Expansion.',
    focusPhase: 'Phase 4 (Monat 10)'
  },
  {
    name: 'HSP Steuer',
    category: 'Kanzleiverbund',
    partners: '94 Kanzlei-Standorte',
    revenue: 'Innovationsführer',
    strategicValue: 'Sehr zentralisiertes IT-Management. Ideal als Pilot-Partner für Vertikal 2 (Steuerberater).',
    focusPhase: 'Phase 4 (Monat 9)'
  }
];

export const COMPLIANCE_RULES: ComplianceRule[] = [
  {
    id: 'stgb203',
    title: 'Verletzung von Privatgeheimnissen',
    paragraph: '§ 203 StGB',
    requirement: 'Strafrechtliche Schweigepflicht gilt für Berufsgeheimnisträger (Steuerberater, Anwälte, Ärzte). Ein einfacher AVV nach Art. 28 DSGVO reicht rechtlich NICHT aus!',
    technicalImplementation: 'Vertragliche Verpflichtung als "Sonstige mitwirkende Person" (§ 62a StBerG) in Textform mit formeller Strafbelehrung und Kettenverpflichtung für Subunternehmer.',
    status: 'essential'
  },
  {
    id: 'aws_zdr',
    title: 'AWS Zero Data Retention (ZDR)',
    paragraph: 'AWS Bedrock Policy & US CLOUD Act',
    requirement: 'Keine Speicherung von Prompts, Ausgaben oder Zwischenergebnissen durch den Cloud-Anbieter zur Missbrauchsüberwachung oder zum Modelltraining.',
    technicalImplementation: 'Aktivierung des "Zero Data Retention"-Modus (Retention: NONE) über den AWS Support für AWS Bedrock in Region Frankfurt (eu-central-1). Deaktivierung von Cross-Region-Inference.',
    status: 'essential'
  },
  {
    id: 'audit_log',
    title: 'Revisionssicheres Audit-Log',
    paragraph: 'GoBD & DSGVO Rechenschaftspflicht',
    requirement: 'Jede KI-Entscheidung und jede menschliche Freigabe muss unveränderlich nachvollziehbar protokolliert werden.',
    technicalImplementation: 'Append-Only Tabelle in PostgreSQL mit SHA-256 Prüfsummen-Hashing pro Log-Eintrag (Kein UPDATE/DELETE erlaubt).',
    status: 'phase1'
  },
  {
    id: 'tenant_iso',
    title: 'Strikte Mandantentrennung (Tenancy)',
    paragraph: 'Art. 32 DSGVO',
    requirement: 'Dokumente eines Maklerbüros/Kanzlei dürfen unter keinen Umständen für andere Mandanten einsehbar sein.',
    technicalImplementation: 'PostgreSQL Row-Level Security (RLS) mit Mandanten-ID Context in jedem SQL-Query + pgvector Filter auf Tenant-ID.',
    status: 'essential'
  }
];
