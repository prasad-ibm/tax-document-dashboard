# Tax Document Agent — Dashboard

Interactive demo dashboard for the Tax Document Agent — part of the [NextGen Business Operations Intelligence Platform](https://nextgenbpo.app) AI Asset Library.

AI-powered tax operations: multi-language document intake, classification (W-9/1099/1042-S/VAT/TP), TIN & VAT validation, treaty-aware withholding, provision reconciliation, and e-filing with audit-ready lineage.

## Tabs

1. **Process Flow** — Intake → Classify & Extract → Validate & Compute → File & Archive across 11 steps.
2. **Analysis** — KPI strip (volume, straight-through %, extraction accuracy, on-time filing), open-filings table, document-type bar chart, exception-reason donut.
3. **Agent Insight** — AI findings on missing W-9s, treaty rate changes, reclaim opportunities, and TP gaps with confidence scores.
4. **Agents** — Canvas-animated multi-agent flowchart with simulation runner and agent roster.

## Tech

- Vanilla JS + HTML5 Canvas + SVG. No framework, no build step.
- DM Sans / DM Mono typography.
- Demo data in `data.js` (swap with live endpoint for production).

## Local development

```bash
python -m http.server 8080
# or
npx serve .
```

Open http://localhost:8080.

## Deploy

Push to GitHub and point Azure Static Web Apps / GitHub Pages at the `main` branch root. See `.github/workflows/azure-deploy.yml`.

## Demo data

Illustrative. Benchmark targets drawn from:

- KPMG Tax Reimagined (AI-driven indirect tax cuts cycle time by 40%)
- Deloitte Tax Transformation (extraction accuracy 98%+ achievable)
- EY Tax Technology (treaty-aware withholding saves 5–15% cash tax)

## License

MIT
