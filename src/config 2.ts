import fs from 'node:fs';
import path from 'node:path';
import modelRunManifest from './data/model_run_manifest.json';
import documentsIndex from './data/documents-index.json';
import publicationsManifest from './data/publications.json';

export const SITE_ORIGIN = 'https://deltapolicy.org.uk';
export const SITE_BASE = '';
export const SITE_URL = `${SITE_ORIGIN}/`;

export const RELEASE_VERSION = 'Document Suite v1.1';
export const RELEASE_LABEL = 'Public Release v1.1, December 2026';
export const MODEL_VERSION = `v${modelRunManifest.engine_version}`;
export const RELEASE_DATE = 'December 2026';
export const ASSURANCE_SUMMARY = '69/69 Automated Verification Checks Passing';
export const OFS_DEADLINE_LABEL = 'Priority Ahead of 4 Feb 2027 OfS 2026.63 Deadline';

// Authoritative Zenodo Community & Concept DOIs
export const ZENODO_COMMUNITY_URL = 'https://zenodo.org/communities/project-delta';

// Software Archive Concept DOI (delta-antigravity-engine)
export const ZENODO_SOFTWARE_DOI = '10.5281/zenodo.25068831';
export const ZENODO_SOFTWARE_URL = `https://doi.org/${ZENODO_SOFTWARE_DOI}`;

// Pillar 1 Concept DOI (Working-Age Welfare Reform / Universal Credit)
export const PILLAR1_ZENODO_DOI = '10.5281/zenodo.25633294';
export const PILLAR1_ZENODO_URL = `https://doi.org/${PILLAR1_ZENODO_DOI}`;

// Pillar 2 Concept DOI (Higher Education Finance & Student Housing)
export const PILLAR2_ZENODO_DOI = '10.5281/zenodo.25633486';
export const PILLAR2_ZENODO_URL = `https://doi.org/${PILLAR2_ZENODO_DOI}`;
export const ZENODO_DOI = PILLAR2_ZENODO_DOI;
export const ZENODO_URL = PILLAR2_ZENODO_URL;

// Pillar 3 Concept DOI (Mortgage Arrears Protection)
export const PILLAR3_RELEASE_VERSION = RELEASE_VERSION;
export const PILLAR3_MODEL_VERSION = MODEL_VERSION;
export const PILLAR3_CHECKS_PASSING = '69/69';
export const PILLAR3_ZENODO_DOI = '10.5281/zenodo.25633651';
export const PILLAR3_ZENODO_URL = `https://doi.org/${PILLAR3_ZENODO_DOI}`;
export const PILLAR3_LOCKED_TABLES_URL =
  'https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_v0.5.0_RP3_Tables.md';

// Pillar 4 Concept DOI (Macroeconomic Tax Governance / Unified Fiscal Envelope)
export const PILLAR4_ZENODO_DOI = '10.5281/zenodo.25633771';
export const PILLAR4_ZENODO_URL = `https://doi.org/${PILLAR4_ZENODO_DOI}`;

export const MODEL_REPO_URL = 'https://github.com/peterwrixon/delta-antigravity-engine';
export const LOCKED_TABLES_URL = `https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_${MODEL_VERSION}_PortfolioAPlus_Locked_Tables.md`;
export const PORTFOLIO_B_TABLES_URL = `https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/portfolio_b/DELTA_${MODEL_VERSION}_PortfolioB_Locked_Tables.md`;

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
export const CONTACT_EMAIL = 'contact@deltapolicy.org.uk';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/peter-wrixon';

export const DATASET_CREATOR = {
  '@type': 'Person',
  name: AUTHOR_NAME,
  url: SITE_URL,
  sameAs: [LINKEDIN_URL],
};

export const HARVARD_PILLAR1_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 1: Working-Age Welfare Reform and Essential Living Standards Floor (${RELEASE_VERSION}, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR1_ZENODO_DOI}`;

export const HARVARD_PUBLICATION_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 2: Higher Education Finance and Public Trust Student Housing (${RELEASE_VERSION}, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR2_ZENODO_DOI}`;

export const HARVARD_PILLAR3_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 3: Preventative Two-Tier Mortgage Arrears Protection (${RELEASE_VERSION}, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR3_ZENODO_DOI}`;

export const HARVARD_PILLAR4_CITATION = `Wrixon, P. (2026) Project DELTA Pillar 4: Macroeconomic Tax Governance and Unified Fiscal Envelope (${RELEASE_VERSION}, Model ${MODEL_VERSION}). Zenodo. https://doi.org/${PILLAR4_ZENODO_DOI}`;

export const HARVARD_SOFTWARE_CITATION = `Wrixon, P. (2026) Project DELTA Fiscal Microsimulation Engine (Model ${MODEL_VERSION}) [Software]. Zenodo. https://doi.org/${ZENODO_SOFTWARE_DOI}`;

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
