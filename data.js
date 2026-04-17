/* Tax Document Agent — Demo Data */
window.DASHBOARD_DATA = {
  meta: {
    title: 'Tax Document Agent',
    subtitle: 'Tax Operations · Direct & Indirect',
    period: 'FY 2026 · Period 4',
    version: '1.0.0',
    regions: ['Global', 'North America', 'EMEA', 'Asia Pacific', 'Latin America']
  },
  theme: {
    accent: '#0353E9',
    accentSoft: '#e8f0ff',
    logo: 'TX'
  },

  // ===================================================================
  // TAB 1: PROCESS FLOW
  // ===================================================================
  processFlow: {
    title: 'Tax Document Processing — End-to-End Flow',
    subtitle: 'Intake, classify, extract, validate, and file tax documents (W-9, 1099, 1042-S, VAT returns, transfer-pricing packages) with full audit trail.',
    phases: ['Intake', 'Classify & Extract', 'Validate & Compute', 'File & Archive'],
    steps: [
      { phase: 'Intake', name: 'Document Receipt', desc: 'Email, vendor portal, tax-authority portal, mailroom scan', systems: ['Email', 'Portal', 'Scan'] },
      { phase: 'Intake', name: 'OCR + Language Detection', desc: 'Multi-language OCR with layout retention for forms and free-text', systems: ['IDP'], ai: true },
      { phase: 'Classify & Extract', name: 'Document Classifier', desc: 'Classify into W-9, W-8BEN, 1099-MISC, 1099-NEC, 1042-S, VAT invoice, TP report, etc.', systems: ['ML Model'], ai: true },
      { phase: 'Classify & Extract', name: 'Field Extraction', desc: 'Pull TIN, FEIN, VAT IDs, amounts, withholding, country codes, signatures', systems: ['IDP', 'LLM'], ai: true },
      { phase: 'Classify & Extract', name: 'Jurisdiction Resolver', desc: 'Map to country / state / municipality and identify applicable tax regimes', systems: ['Vertex', 'Rules'], ai: true },
      { phase: 'Validate & Compute', name: 'TIN / VAT Validation', desc: 'Real-time IRS TIN match, VIES VAT validation, and sanctions check', systems: ['IRS', 'VIES', 'OFAC'] },
      { phase: 'Validate & Compute', name: 'Withholding Calc', desc: 'Apply treaty rates, backup withholding logic, and state-level deltas', systems: ['Vertex', 'SAP'], ai: true },
      { phase: 'Validate & Compute', name: 'Provision Adjustment', desc: 'Reconcile documents against tax provision and flag deferred tax impacts', systems: ['OneStream', 'SAP'], ai: true },
      { phase: 'File & Archive', name: 'Return Assembly', desc: 'Generate filing packages (1099 bulk file, Form 1042, VAT return)', systems: ['Tax Engine'], ai: true },
      { phase: 'File & Archive', name: 'E-File & Confirmation', desc: 'Submit to IRS FIRE, state portals, and EU OSS; capture confirmation numbers', systems: ['IRS FIRE', 'State'] },
      { phase: 'File & Archive', name: 'Audit-Ready Archive', desc: 'Immutable WORM archive with lineage from source document to filed return', systems: ['S3', 'Ledger'] }
    ]
  },

  // ===================================================================
  // TAB 2: ANALYSIS
  // ===================================================================
  analysis: {
    kpis: [
      { label: 'Documents / Month', value: '32,180', delta: '▲ 4.1% vs prior mo', trend: 'up' },
      { label: 'Straight-Through %', value: '76.8%', delta: '▲ 9.4 pts YTD', trend: 'up' },
      { label: 'Avg Extraction Accuracy', value: '98.2%', delta: '▲ 1.1 pts YoY', trend: 'up' },
      { label: 'Filings on Time', value: '99.4%', delta: '▲ 2.6 pts YoY', trend: 'up' }
    ],
    table: {
      title: 'Open Filings — Next 30 Days',
      subtitle: 'Jurisdiction-level health. Click a row for document-level drill-down.',
      columns: [
        { key: 'filing', label: 'Filing' },
        { key: 'jurisdiction', label: 'Jurisdiction' },
        { key: 'docs', label: 'Documents', kind: 'num' },
        { key: 'extracted', label: 'Extracted %', kind: 'num' },
        { key: 'exceptions', label: 'Exceptions', kind: 'num' },
        { key: 'dueDate', label: 'Due' },
        { key: 'status', label: 'Status', kind: 'pill', pillClassKey: 'statusClass' }
      ],
      rows: [
        { filing: 'Form 1099-NEC (Tax Yr filing)', jurisdiction: 'IRS Federal', docs: '8,420', extracted: '99%', exceptions: '24', dueDate: 'Jan 31', status: 'On Track', statusClass: 'good' },
        { filing: 'Form 1042 / 1042-S', jurisdiction: 'IRS Federal', docs: '1,940', extracted: '97%', exceptions: '41', dueDate: 'Mar 15', status: 'On Track', statusClass: 'good' },
        { filing: 'VAT Return OSS', jurisdiction: 'EU (Luxembourg)', docs: '6,240', extracted: '98%', exceptions: '62', dueDate: 'Apr 30', status: 'On Track', statusClass: 'good' },
        { filing: 'VAT Return Standard', jurisdiction: 'United Kingdom', docs: '3,180', extracted: '94%', exceptions: '118', dueDate: 'May 07', status: 'Watch', statusClass: 'warn' },
        { filing: 'GST / HST', jurisdiction: 'Canada', docs: '1,420', extracted: '98%', exceptions: '18', dueDate: 'Apr 30', status: 'On Track', statusClass: 'good' },
        { filing: 'SAF-T (monthly)', jurisdiction: 'Portugal', docs: '820', extracted: '91%', exceptions: '74', dueDate: 'May 20', status: 'Watch', statusClass: 'warn' },
        { filing: 'State W/H (multi-state)', jurisdiction: 'US States × 41', docs: '4,180', extracted: '96%', exceptions: '126', dueDate: 'Apr 30', status: 'Watch', statusClass: 'warn' },
        { filing: 'Transfer Pricing (local file)', jurisdiction: 'DE / FR / IT', docs: '214', extracted: '88%', exceptions: '36', dueDate: 'Jun 30', status: 'At Risk', statusClass: 'bad' }
      ]
    },
    barChart: {
      title: 'Document Volume by Type',
      subtitle: 'Last 30 days',
      data: [
        { label: '1099-NEC / MISC', value: 8420, valueLabel: '8.4k' },
        { label: 'VAT Invoices', value: 7240, valueLabel: '7.2k' },
        { label: 'W-8 / W-9', value: 5180, valueLabel: '5.2k' },
        { label: '1042-S', value: 3940, valueLabel: '3.9k' },
        { label: 'State W/H', value: 3120, valueLabel: '3.1k' },
        { label: 'TP / CbCR', value: 1640, valueLabel: '1.6k' },
        { label: 'Other', value: 1180, valueLabel: '1.2k' }
      ]
    },
    donut: {
      title: 'Exception Reasons',
      subtitle: 'Of 3,240 exceptions in the last 30 days',
      data: [
        { label: 'TIN / VAT validation fail', value: 940, valueLabel: '940', color: '#0353E9' },
        { label: 'Missing treaty cert', value: 680, valueLabel: '680', color: '#1E78FF' },
        { label: 'Withholding rate dispute', value: 510, valueLabel: '510', color: '#7C3AED' },
        { label: 'Jurisdiction ambiguous', value: 420, valueLabel: '420', color: '#F96167' },
        { label: 'Signature missing', value: 380, valueLabel: '380', color: '#F7B500' },
        { label: 'Other', value: 310, valueLabel: '310', color: '#8A8FA3' }
      ]
    }
  },

  // ===================================================================
  // TAB 3: AGENT INSIGHT
  // ===================================================================
  agentInsight: {
    title: 'Agent Insight',
    subtitle: 'AI-generated findings, explanations, and recommended actions from the tax document agents.',
    stats: [
      { label: 'Insights This Week', value: '38', color: 'var(--accent)' },
      { label: 'Requiring Action', value: '9', color: 'var(--alert)' },
      { label: 'Auto-Resolved', value: '26', color: 'var(--success)' },
      { label: 'Avg Confidence', value: '92%', color: 'var(--accent)' }
    ],
    insights: [
      {
        title: '412 vendors missing W-9 before 1099 filing window',
        subject: '$14.8M in reportable payments at risk of backup withholding',
        priority: 'High',
        priorityClass: 'bad',
        agent: 'TIN Validation Agent',
        timestamp: '4 min ago',
        body: 'IRS TIN match returned mismatches or missing forms for 412 vendors with reportable payments YTD. Backup withholding at 24% would apply to $14.8M if unresolved before filing. Auto-drafted outreach emails are ready for AP review.',
        confidence: 96
      },
      {
        title: 'UK VAT reclaim opportunity — £186K unclaimed',
        subject: '1,240 invoices with valid UK VAT but coded as non-recoverable',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Jurisdiction Resolver',
        timestamp: '22 min ago',
        body: 'Invoices from 38 UK-registered suppliers were coded as non-recoverable VAT based on an outdated expense category mapping. Reclassification to recoverable would recover £186,400 in Q1. Recommend bulk re-code and amended return.',
        confidence: 89
      },
      {
        title: 'Treaty rate change — Germany-US effective Apr 1',
        subject: 'Withholding drops from 15% to 10% on 142 dividend/royalty flows',
        priority: 'High',
        priorityClass: 'bad',
        agent: 'Withholding Agent',
        timestamp: '1 hr ago',
        body: 'New protocol to the US-Germany treaty reduces withholding on qualified dividends and royalties from 15% to 10% for distributions on/after Apr 1. 142 payment instructions need update. Estimated cash savings of $1.12M through year-end.',
        confidence: 98
      },
      {
        title: 'Transfer pricing documentation gap — German entity',
        subject: 'Local file missing benchmark study for 2 related-party flows',
        priority: 'High',
        priorityClass: 'bad',
        agent: 'TP Documentation Agent',
        timestamp: '3 hr ago',
        body: 'Deutschland GmbH local file references benchmark studies from 2024 that do not cover 2 new intercompany service flows introduced in Q1. Missing documentation exposes €4.2M of related-party revenue to adjustment risk. Auto-drafted scope memo is ready.',
        confidence: 91
      },
      {
        title: 'SAF-T Portugal schema update v3.2 coming May 1',
        subject: '8 new mandatory fields; current extraction covers 5 of 8',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Schema Monitor',
        timestamp: '1 day ago',
        body: 'Autoridade Tributária published SAF-T schema v3.2 with 8 new mandatory fields effective May 1. Our current extraction template captures 5. Recommend template update sprint within 2 weeks to avoid rejection of May filings.',
        confidence: 94
      },
      {
        title: 'Duplicate 1099 risk — consolidated EIN vendors',
        subject: '184 vendors submitted under parent + subsidiary EINs',
        priority: 'Medium',
        priorityClass: 'warn',
        agent: 'Duplicate Filer Detection',
        timestamp: '8 hr ago',
        body: 'Vendor graph analysis identified 184 vendors where payments were split across parent EIN and subsidiary EINs that consolidate for tax. Filing both would trigger IRS B-notice. Recommend consolidation to the parent EIN per the reported consolidated filing election.',
        confidence: 87
      }
    ]
  },

  // ===================================================================
  // TAB 4: AGENTS
  // ===================================================================
  agents: {
    title: 'Agentic Orchestration',
    subtitle: 'Specialized agents coordinate tax document intake, classification, validation, and filing with auditable lineage from source to return.',
    roster: [
      { id: 'orch', name: 'Orchestrator', phase: 'Control', role: 'Coordinates the tax document agent mesh, manages filing calendar, surfaces exceptions.', tools: ['Workflow', 'Audit Log'], color: '#7c3aed', simAction: 'initializing tax agent mesh...' },
      { id: 'ocr', name: 'OCR / IDP Agent', phase: 'Intake', role: 'Extracts form data from multi-language tax documents with layout retention.', tools: ['Azure DI', 'LLM'], color: '#0353E9', simAction: 'extracting 210 new tax documents...' },
      { id: 'classify', name: 'Document Classifier', phase: 'Intake', role: 'Classifies documents into W-9, 1099, 1042-S, VAT, TP report, and other taxonomies.', tools: ['ML Classifier'], color: '#0353E9', simAction: 'classifying document types...' },
      { id: 'jurisdiction', name: 'Jurisdiction Resolver', phase: 'Classify', role: 'Maps documents to country/state/municipality and applicable tax regimes.', tools: ['Vertex', 'Rules'], color: '#00875a', simAction: 'resolving jurisdictions & treaties...' },
      { id: 'tin', name: 'TIN / VAT Validator', phase: 'Validate', role: 'Real-time IRS TIN match, VIES VAT validation, and OFAC sanctions screening.', tools: ['IRS', 'VIES', 'OFAC'], color: '#00875a', simAction: 'validating TINs & VAT IDs...' },
      { id: 'withhold', name: 'Withholding Agent', phase: 'Validate', role: 'Applies treaty rates, backup withholding logic, and state-level deltas.', tools: ['Vertex', 'SAP'], color: '#00875a', simAction: 'calculating withholding rates...' },
      { id: 'provision', name: 'Provision Reconciler', phase: 'Validate', role: 'Reconciles documents to tax provision and flags deferred tax impacts.', tools: ['OneStream', 'SAP'], color: '#b45309', simAction: 'reconciling to provision...' },
      { id: 'tp', name: 'TP Documentation Agent', phase: 'Validate', role: 'Monitors transfer pricing coverage and drafts local-file updates.', tools: ['TP DB', 'LLM'], color: '#b45309', simAction: 'scanning TP documentation coverage...' },
      { id: 'filer', name: 'Return Assembler', phase: 'File', role: 'Assembles filing packages and submits to IRS FIRE, state portals, and EU OSS.', tools: ['Tax Engine', 'FIRE'], color: '#0353E9', simAction: 'assembling filing packages...' },
      { id: 'archive', name: 'Audit Archivist', phase: 'File', role: 'Writes immutable WORM archive with full lineage from source to filed return.', tools: ['S3 WORM', 'Ledger'], color: '#0353E9', simAction: 'writing audit-ready archive...' }
    ],
    edges: [
      ['orch', 'ocr'],
      ['ocr', 'classify'],
      ['classify', 'jurisdiction'],
      ['jurisdiction', 'tin'],
      ['jurisdiction', 'withhold'],
      ['tin', 'provision'],
      ['withhold', 'provision'],
      ['classify', 'tp'],
      ['provision', 'filer'],
      ['tp', 'filer'],
      ['filer', 'archive']
    ]
  }
};
