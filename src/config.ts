import fs from 'node:fs';
import path from 'node:path';
import modelRunManifest from './data/model_run_manifest.json';
import documentsIndex from './data/documents-index.json';
import publicationsManifest from './data/publications.json';

export const SITE_ORIGIN = 'https://deltapolicy.org.uk';
export const SITE_BASE = '';
export const SITE_URL = `${SITE_ORIGIN}/`;

export const RELEASE_VERSION = 'Release Edition v2.1';
export const MODEL_VERSION = `v${modelRunManifest.engine_version}`;
export const RELEASE_DATE = 'December 2026';
export const ASSURANCE_SUMMARY = '62/62 Automated Verification Checks Passing';
export const OFS_DEADLINE_LABEL = 'Priority Ahead of 4 Feb 2027 OfS 2026.63 Deadline';

// Primary Citation: Zenodo Publication Concept DOI (Pillar 2 Policy Suite)
export const ZENODO_DOI = '10.5281/zenodo.25068905';
export const ZENODO_URL = `https://doi.org/${ZENODO_DOI}`;
export const ZENODO_BADGE_URL = `https://zenodo.org/badge/DOI/${ZENODO_DOI}.svg`;

// Technical Model Citation: Zenodo Software Concept DOI (GitHub Model Archive)
export const ZENODO_SOFTWARE_DOI = '10.5281/zenodo.25068831';
export const ZENODO_SOFTWARE_URL = `https://doi.org/${ZENODO_SOFTWARE_DOI}`;
export const ZENODO_SOFTWARE_BADGE_URL = `https://zenodo.org/badge/DOI/${ZENODO_SOFTWARE_DOI}.svg`;

// Pillar 3 (Mortgage Protection Suite): Zenodo Publication Concept DOI (6-PDF Policy Suite)
export const PILLAR3_RELEASE_VERSION = 'Release Edition v3.0';
export const PILLAR3_MODEL_VERSION = 'v0.5.0';
export const PILLAR3_CHECKS_PASSING = '62/62';
export const PILLAR3_ZENODO_RECORD_ID = '25107772';
export const PILLAR3_ZENODO_VERSION_RECORD_ID = '25107773';
export const PILLAR3_ZENODO_DOI = '10.5281/zenodo.25107772';
export const PILLAR3_ZENODO_URL = `https://doi.org/${PILLAR3_ZENODO_DOI}`;
export const PILLAR3_ZENODO_RECORD_URL = `https://zenodo.org/records/${PILLAR3_ZENODO_RECORD_ID}`;
export const PILLAR3_ZENODO_BADGE_URL = `https://zenodo.org/badge/DOI/${PILLAR3_ZENODO_DOI}.svg`;
export const PILLAR3_LOCKED_TABLES_URL =
  'https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_v0.5.0_RP3_Tables.md';

export const MODEL_REPO_URL = 'https://github.com/peterwrixon/delta-antigravity-engine';
export const UC_REPO_URL = 'https://github.com/peterwrixon/DELTA_UC_Welfare_Modelling';
export const LOCKED_TABLES_URL = `https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_${MODEL_VERSION}_Locked_Tables.md`;
export const PORTFOLIO_B_TABLES_URL = `https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/portfolio_b/DELTA_${MODEL_VERSION}_Locked_Tables.md`;

export const PUBLICATIONS_MANIFEST = publicationsManifest;
export const DOCUMENTS_INDEX = documentsIndex;
export const MODEL_RUN_MANIFEST = modelRunManifest;

export type SyncedDocumentMeta = (typeof documentsIndex.documents)[number];

export function getDocumentById(docId: string): SyncedDocumentMeta {
  const found = documentsIndex.documents.find((d) => d.docId === docId);
  if (!found) {
    throw new Error(`Document "${docId}" not found in src/data/documents-index.json`);
  }
  return found;
}

export const AUTHOR_NAME = 'Peter Wrixon';
export const CONTACT_EMAIL = 'peterwrixon@outlook.com';
export const WHATSAPP_NUMBER = '+44 7300 308273';
export const WHATSAPP_URL = 'https://wa.me/447300308273';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/peter-wrixon';

export const HARVARD_PUBLICATION_CITATION = `Wrixon, P. (2026) Project DELTA: Ending University Insolvency, Student Poverty and Broken Student Finance — Higher Education Policy Suite (Release Edition v2.1, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${ZENODO_DOI}`;

export const HARVARD_SOFTWARE_CITATION = `Wrixon, P. (2026) Project DELTA Fiscal Microsimulation Engine (Model ${MODEL_VERSION}) [Software]. Zenodo. https://doi.org/${ZENODO_SOFTWARE_DOI}`;

export const HARVARD_PILLAR3_CITATION = `Wrixon, P. (2026) Project DELTA Mortgage Protection Suite — Release Edition v3.0 (Model ${PILLAR3_MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR3_ZENODO_DOI}`;

export const HARVARD_PILLAR1_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 1: Universal Credit Subsistence Floor — Research Paper, Policy Paper & Visual Explainers (Release Edition v2.1, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR3_ZENODO_DOI}`;

export const HARVARD_PILLAR4_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 4: Unified Fiscal Envelope & Tax Portfolios — Capstone Research Paper, Briefs & Explainer (Release Edition v2.1, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR3_ZENODO_DOI}`;

export const INDEPENDENT_COMMISSION_NOTICE =
  'Project DELTA is an independent analytical research and policy-design workstream. No UK political party, government department, statutory regulator, or external research institute has commissioned, reviewed, or endorsed these papers. All comparisons against HM Treasury, OBR, ONS, or regulatory appraisal standards—and against published party manifestos or think-tank frameworks—reflect the author\'s independent analysis of publicly available documents as of December 2026. All underlying code, configurations, and automated verification tests are published openly for independent audit.';

export const AUTHOR_BIO =
  'Peter Wrixon — independent public policy analyst; formerly Student Loans Forecasting Analyst at the Department for Education and Fiscal Statistics Development Analyst at HM Treasury.';

/**
 * Prefix any internal route, hash anchor, asset, or download path with the configured
 * Astro base path (root `/` on deltapolicy.org.uk) so links resolve cleanly everywhere.
 */
export function withBase(inputPath: string): string {
  const rawBase = import.meta.env.BASE_URL || SITE_BASE;
  const normalizedBase =
    rawBase === '/' ? '' : rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

  if (!inputPath || inputPath === '/') {
    return `${normalizedBase}/`;
  }
  if (inputPath.startsWith('#')) {
    return `${normalizedBase}/${inputPath}`;
  }
  const cleanPath = inputPath.startsWith('/') ? inputPath : `/${inputPath}`;
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Build an absolute URL (for OpenGraph / canonical meta tags) using SITE_ORIGIN + withBase().
 */
export function withSiteUrl(inputPath: string): string {
  return `${SITE_ORIGIN}${withBase(inputPath)}`;
}

/**
 * Read exact byte size of a synced file in public/ at build time and format cleanly as KB or MB.
 */
export function getPublicFileSizeLabel(publicRelativePath: string): string {
  const cleanRel = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', cleanRel);
  const stat = fs.statSync(fullPath);
  const bytes = stat.size;
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}
