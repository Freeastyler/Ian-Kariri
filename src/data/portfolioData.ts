export type ForensicSkillCategory = 'all' | 'investigation' | 'digital' | 'compliance';

export interface ForensicSkillItem {
  id: string;
  category: Exclude<ForensicSkillCategory, 'all'>;
  pillarLabel: string;
  academicBacking: string;
  title: string;
  description: string;
  techniques: string[];
}

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#leadership', label: 'Field Audit' },
  { href: '#forensic-skills', label: 'Forensic Skills' },
  { href: '#skills', label: 'Capabilities' },
  { href: '#vision', label: 'Vision' },
] as const;

export const MARQUEE_TRACK_ONE = [
  'Forensic Accounting',
  'Fraud Examination',
  'Audit Trail Reconstruction',
  'IFRS & GAAP Standards',
  'Benford’s Law Testing',
  'Asset & Fund Tracing',
  'Inventory Shrinkage Audits',
  'KRA eTIMS Verification',
  'ISA Auditing Compliance',
];

export const MARQUEE_TRACK_TWO = [
  'Ledger Interrogation',
  'Internal Control Testing',
  'Dispute & Loss Quantification',
  'M-Pesa Cashflow Forensics',
  'SQL Anomaly Queries',
  'CPA Qualification Track',
  'Corporate Governance',
  'Python Audit Analytics',
  'Financial Irregularity Review',
];

export const FORENSIC_SKILLS: ForensicSkillItem[] = [
  {
    id: 'fraud-detection',
    category: 'investigation',
    pillarLabel: 'Fraud Examination',
    academicBacking: 'Maseno University · Financial Auditing & Assurance',
    title: 'Financial Irregularity & Fraud Detection',
    description:
      'Systematic examination of general ledgers, vendor master files, and disbursement records to uncover fictitious invoicing, duplicate payments, payroll anomalies, and management journal-entry overrides.',
    techniques: [
      'Horizontal & vertical financial statement anomaly analysis',
      'Vendor-employee cross-matching & shell entity screening',
      'Cut-off testing & revenue recognition scrutiny under IFRS',
    ],
  },
  {
    id: 'digital-ledger-forensics',
    category: 'digital',
    pillarLabel: 'Digital Forensics',
    academicBacking: 'Maseno University IT Track · Codecademy',
    title: 'Programmatic Ledger & Cashflow Interrogation',
    description:
      'Applying relational database querying and Python scripts to analyze complete transaction populations rather than small manual samples—reconciling ERP journals against bank and M-Pesa mobile money statements.',
    techniques: [
      '100% population testing via SQL & Python data pipelines',
      'Benford’s Law first-digit frequency distribution checks',
      'Automated bank & M-Pesa statement trail reconstruction',
    ],
  },
  {
    id: 'evidence-quantification',
    category: 'investigation',
    pillarLabel: 'Litigation Support',
    academicBacking: 'kasneb CPA Track · Quantitative Finance',
    title: 'Loss Quantification & Forensic Documentation',
    description:
      'Calculating economic damages, inventory shrinkage valuation, and cash misappropriation exposure while maintaining structured, verifiable working papers suitable for audit committees and dispute resolution.',
    techniques: [
      'Traceable working-paper schedules & chain-of-custody logs',
      'Inventory variance & physical-to-book valuation models',
      'Net-worth & cashflow discrepancy reconstruction',
    ],
  },
  {
    id: 'internal-controls-compliance',
    category: 'compliance',
    pillarLabel: 'Controls & Governance',
    academicBacking: 'kasneb CPA Track · Statutory Compliance',
    title: 'Internal Controls, Tax & Regulatory Assurance',
    description:
      'Evaluating segregation of duties, procurement approval workflows, and statutory tax filings—identifying control gaps that create fraud exposure and designing practical preventive safeguards.',
    techniques: [
      'Segregation of duties & ERP access-privilege reviews',
      'KRA eTIMS & VAT invoice trail verification',
      'ISA-aligned internal control remediation frameworks',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'forensic-core',
    title: 'Forensic & Investigative Accounting',
    subtitle: 'Evidence, Tracing & Standards',
    items: [
      'Financial Statement Fraud Analysis (IFRS / GAAP)',
      'Audit Trail & Ledger Reconstruction',
      'Physical Stock & Shrinkage Investigation',
      'Economic Loss & Variance Quantification',
    ],
  },
  {
    id: 'assurance-tax',
    title: 'Statutory Audit & Compliance',
    subtitle: 'Governance & Regulatory Controls',
    items: [
      'International Standards on Auditing (ISA)',
      'Internal Control & Risk Assessment (ERM)',
      'Tax Compliance & KRA eTIMS Reconciliation',
      'Procurement & Disbursement Control Testing',
    ],
  },
  {
    id: 'analytical-tools',
    title: 'Forensic Data & Tech Toolkit',
    subtitle: 'Full-Population Interrogation',
    items: [
      'SQL & Relational Database Auditing',
      'Python for Anomaly & Trend Detection',
      'Advanced Excel (VBA, Power Query, Pivot Modeling)',
      'Power BI Investigative Reporting Dashboards',
    ],
  },
] as const;
