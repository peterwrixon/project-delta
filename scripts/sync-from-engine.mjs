#!/usr/bin/env node
/**
 * Deterministic, idempotent Engine-to-Astro Sync Pipeline (Project DELTA)
 *
 * Syncs from delta-antigravity-engine into project-delta:
 *  1. All 17 frozen release PDFs -> public/pdfs/
 *  2. Structured JSON specs, summary, horizons, manifest & paragraph_index -> src/data/ (+ Chart.js specs -> public/charts/)
 *  3. Web-wide 300 DPI fallback/OG PNGs (excluding a4_print/) -> public/charts/
 *  4. Canonical Markdown manuscripts -> Astro MDX Content Collection (src/content/documents/*.mdx)
 *     - Extracts H1 title & subtitle into typed frontmatter
 *     - Converts <span class="para-num">X.Y</span> to linkable id="para-X-Y" anchors
 *     - Auto-links RP-2 ¶X.Y and MN-2 ¶X.Y paragraph references verified against paragraph_index.json
 *     - Rewrites relative chart image embeds + italic Figure captions into interactive <DeltaChart /> MDX components
 *     - Escapes MDX-unsafe < and non-math {/} deterministically while preserving LaTeX math
 *  5. Records deterministic SHA-256 sync state (src/data/sync-state.json) & index (src/data/documents-index.json)
 *
 * Usage:
 *   npm run sync:engine
 *   node scripts/sync-from-engine.mjs --engine-dir /path/to/delta-antigravity-engine
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(__dirname, 'sync-manifest.json');

function parseArgs(argv) {
  const opts = {
    engineDir: process.env.DELTA_ENGINE_DIR || path.resolve(REPO_ROOT, '..', 'delta-antigravity-engine'),
  };
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === '--engine-dir' && argv[i + 1]) {
      opts.engineDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (argv[i].startsWith('--engine-dir=')) {
      opts.engineDir = path.resolve(argv[i].slice('--engine-dir='.length));
    }
  }
  return opts;
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}

function countPdfPages(pdfBuffer, label) {
  if (!pdfBuffer.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
    throw new Error(`Invalid PDF header in ${label}`);
  }
  const latin1 = pdfBuffer.toString('latin1');
  const counts = [];
  for (const m of latin1.matchAll(/\/Type\s*\/Pages\b[^>]{0,400}?\/Count\s+(\d+)/gs)) {
    counts.push(Number(m[1]));
  }
  for (const m of latin1.matchAll(/\/Count\s+(\d+)[^>]{0,400}?\/Type\s*\/Pages\b/gs)) {
    counts.push(Number(m[1]));
  }
  if (counts.length > 0) {
    return Math.max(...counts);
  }
  const pages = latin1.match(/\/Type\s*\/Page\b(?!s)/g);
  if (!pages || pages.length === 0) {
    throw new Error(`Unable to determine PDF page count for ${label}`);
  }
  return pages.length;
}

function writeIfChanged(destPath, contentBuf, stats, stateHashes) {
  const rel = path.relative(REPO_ROOT, destPath).split(path.sep).join('/');
  const nextHash = sha256(contentBuf);
  stateHashes[rel] = nextHash;

  if (fs.existsSync(destPath)) {
    const prevBuf = fs.readFileSync(destPath);
    if (sha256(prevBuf) === nextHash) {
      stats.unchanged.push(rel);
      return 'unchanged';
    }
    fs.writeFileSync(destPath, contentBuf);
    stats.updated.push(rel);
    return 'updated';
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, contentBuf);
  stats.added.push(rel);
  return 'added';
}

function yamlQuote(str) {
  return JSON.stringify(String(str ?? ''));
}

function jsxAttr(str) {
  return JSON.stringify(String(str ?? ''));
}

/**
 * Escape MDX-unsafe syntax outside code fences, inline code, LaTeX math ($...$ / $$...$$),
 * and whitelisted HTML/JSX tags (<span ...>, </span>, <DeltaChart ... />).
 */
function sanitizeLineForMdx(line) {
  // Never alter lines that are pure JSX component tags we emitted
  if (line.trim().startsWith('<DeltaChart ')) {
    return line;
  }

  // Split by protected regions: inline code (`...`), display math ($$...$$), inline math ($...$),
  // and allowed HTML tags (<span ...>, </span>, <br/>, <a ...>, </a>)
  const tokenRegex =
    /(`[^`]+`|\$\$[^$]+\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$|<\/?(?:span|sup|sub|br|a)\b[^>]*>)/g;

  const parts = line.split(tokenRegex);
  return parts
    .map((part, idx) => {
      // Odd indices are matched protected tokens
      if (idx % 2 === 1) {
        return part;
      }
      let out = part;
      // Escape curly braces in prose so MDX never evaluates them as JS expressions
      out = out.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
      // Escape `<` when not starting a valid HTML tag (e.g. `<£2.93bn`, `<16°C`, `<=`, `< `)
      out = out.replace(/<(?![a-zA-Z/])/g, '&lt;');
      return out;
    })
    .join('');
}

/**
 * Auto-link verified `RP-1 ¶X.Y`, `RP-2 ¶X.Y`, `RP-4 ¶X.Y`, and `MN-2 ¶X.Y` citations to exact
 * paragraph anchors, skipping inside existing markdown links or headings.
 */
function autoLinkParagraphRefs(line, validAnchors, basePath, currentDocId) {
  if (line.trim().startsWith('#') || line.trim().startsWith('<DeltaChart ')) {
    return line;
  }
  const refRegex = /\b(RP-1|RP-2|RP-4|MN-2)\s+¶(\d+\.\d+)\b/g;
  // Avoid double-linking if already inside [...]
  if (line.includes(`](${basePath}/documents/`)) {
    return line;
  }
  return line.replace(refRegex, (match, docCode, paraNum) => {
    const key = `${docCode} ¶${paraNum}`;
    if (!validAnchors.has(key)) {
      return match;
    }
    const anchorId = `para-${paraNum.replace('.', '-')}`;
    if (docCode === currentDocId) {
      return `[${match}](#${anchorId})`;
    }
    const targetSlug = docCode.toLowerCase();
    return `[${match}](${basePath}/documents/${targetSlug}/#${anchorId})`;
  });
}

/**
 * Convert bare `/fiscal-terms` or `/budgeting-guide` references in synced prose into clickable links
 * prefixed with the configured Astro base path.
 */
function autoLinkGuidePaths(line, basePath) {
  if (line.trim().startsWith('<DeltaChart ')) {
    return line;
  }
  return line
    .replace(/(^|[\s(])(\/fiscal-terms)\b(?!\))/g, `$1[/fiscal-terms](${basePath}/fiscal-terms/)`)
    .replace(/\]\(\/fiscal-terms\/?\)/g, `](${basePath}/fiscal-terms/)`)
    .replace(/(^|[\s(])(\/budgeting-guide)\b(?!\))/g, `$1[/budgeting-guide](${basePath}/budgeting-guide/)`)
    .replace(/\]\(\/budgeting-guide\/?\)/g, `](${basePath}/budgeting-guide/)`);
}

/**
 * Apply deterministic web-edition presentation harmonisation (removing stale draft tags,
 * retired PP-4 cross-references, and legacy phrasing) consistently across both MDX web editions
 * and lossless public/markdown/*.md exports.
 */
function normalizePublishedMarkdown(text) {
  return text
    .replace(/\bv0\.5\.0-dev\b/g, 'v0.5.2')
    .replace(/\b0\.5\.0-dev\b/g, '0.5.2')
    .replace(/\b24-hour mortgage arrears liquidity\b/g, '48-hour mortgage arrears liquidity')
    .replace(/\bPolicy Paper 4's\b/g, "RP-4's")
    .replace(/\bPolicy Paper 4’s\b/g, 'RP-4’s')
    .replace(/\bPolicy Paper 4\s*\(PP-4\)/g, 'Research Paper 4 (RP-4)')
    .replace(/\bPolicy Paper 4\b/g, 'Research Paper 4 (RP-4)')
    .replace(/\bPP-1 to PP-4\b/g, 'PP-1 to PP-3 and RP-4')
    .replace(/\b97\.6%/g, 'above-97%')
    .replace(/https?:\/\/peterwrixon\.github\.io\/project-delta/g, 'https://deltapolicy.org.uk')
    .replace(/http:\/\/deltapolicy\.org\.uk/g, 'https://deltapolicy.org.uk')
    .replace(/peterwrixon@outlook\.com|pwcwrixon@gmail\.com/gi, 'contact@deltapolicy.org.uk')
    .replace(/\bRelease Edition v2\.1\b/g, 'Document Suite v1.0');
}
function transformMarkdownToMdx(rawMd, docCfg, context) {
  const { chartMapping, validAnchors, basePath, pdfMeta, mdMeta, resolvedModelVersion, deterministicSyncTag } = context;

  // Normalise line endings
  const lines = rawMd.replace(/\r\n/g, '\n').split('\n');

  // 1. Extract top `# H1` title
  let extractedTitle = docCfg.docId;
  let bodyStartIdx = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(/^#\s+(.+)$/);
    if (m) {
      extractedTitle = m[1].trim();
      bodyStartIdx = i + 1;
      break;
    }
  }

  // Skip leading blank lines after H1
  while (bodyStartIdx < lines.length && lines[bodyStartIdx].trim() === '') {
    bodyStartIdx += 1;
  }

  // Extract concise subtitle from first bold/italic metadata line if present (kept in body too or frontmatter)
  let subtitle = docCfg.audience;
  if (bodyStartIdx < lines.length) {
    const firstLine = lines[bodyStartIdx].trim();
    const cleaned = firstLine.replace(/^\*\*|\*\*$/g, '').replace(/^\*|\*$/g, '').trim();
    if (cleaned.length > 0 && cleaned.length <= 220 && !cleaned.startsWith('>') && !cleaned.startsWith('##')) {
      subtitle = cleaned;
    }
  }

  const bodyLines = lines.slice(bodyStartIdx);
  const bodyHasH1 = bodyLines.some((l) => /^#\s+/.test(l));
  const outLines = [];
  let usesDeltaChart = false;
  let hasMath = false;
  let hasParaAnchors = false;
  let inCodeFence = false;
  let inDisplayMath = false;
  let lastHeadingLevel = 1;

  for (let i = 0; i < bodyLines.length; i += 1) {
    let line = bodyLines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence;
      outLines.push(line);
      continue;
    }
    if (inCodeFence) {
      outLines.push(line);
      continue;
    }

    // Protect multi-line $$ ... $$ display-math blocks from MDX brace/angle escaping
    if (trimmed === '$$') {
      inDisplayMath = !inDisplayMath;
      hasMath = true;
      outLines.push(line);
      continue;
    }
    if (inDisplayMath) {
      hasMath = true;
      outLines.push(line);
      continue;
    }

    // Rewrite relative chart image embeds: ![alt](../../outputs/locked_tables/charts/<file>.png)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+\.png)\)$/);
    if (imgMatch) {
      const altText = imgMatch[1].trim();
      const rawUrl = imgMatch[2].trim();
      const filename = path.basename(rawUrl);
      const mapping = chartMapping[filename];

      if (!mapping) {
        throw new Error(`Unmapped chart PNG "${filename}" in ${docCfg.sourceMd}`);
      }

      // Check if next non-empty line is an italic *Figure ...* caption and attach it to <DeltaChart />
      let caption = '';
      let lookahead = i + 1;
      while (lookahead < bodyLines.length && bodyLines[lookahead].trim() === '') {
        lookahead += 1;
      }
      if (lookahead < bodyLines.length) {
        const capMatch = bodyLines[lookahead].trim().match(/^\*(Figure\s+[^*]+)\*$/);
        if (capMatch) {
          caption = capMatch[1].trim();
          i = lookahead;
        }
      }

      usesDeltaChart = true;
      outLines.push(
        `<DeltaChart chartId=${jsxAttr(mapping.chartId)} variant=${jsxAttr(mapping.variant)} alt=${jsxAttr(altText)} caption=${jsxAttr(caption)} fallbackPng=${jsxAttr(`/charts/${filename}`)} />`
      );
      continue;
    }

    // Enforce single-H1 semantic heading hierarchy (page template renders title as <h1>)
    const hMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (hMatch) {
      let level = hMatch[1].length + (bodyHasH1 ? 1 : 0);
      if (level < 2) level = 2;
      if (level > lastHeadingLevel + 1) level = lastHeadingLevel + 1;
      if (level > 6) level = 6;
      lastHeadingLevel = level;
      line = `${'#'.repeat(level)} ${hMatch[2]}`;
    }

    // Convert <span class="para-num">X.Y</span> into linkable <span id="para-X-Y" class="para-num">X.Y</span>
    if (line.includes('class="para-num"')) {
      hasParaAnchors = true;
      line = line.replace(
        /<span class="para-num">(\d+\.\d+)<\/span>/g,
        (_m, num) => `<span id="para-${num.replace('.', '-')}" class="para-num">${num}</span>`
      );
    }

    // Clean web-edition presentation parity (applied identically to public/markdown/*.md exports)
    line = normalizePublishedMarkdown(line);

    // Detect LaTeX math
    if (/\$(?!\s)[^$\n]+?(?<!\s)\$|\$\$/.test(line)) {
      hasMath = true;
    }

    // Auto-link verified RP-1/RP-2/RP-4/MN-2 ¶X.Y references & bare /fiscal-terms paths
    line = autoLinkParagraphRefs(line, validAnchors, basePath, docCfg.docId);
    line = autoLinkGuidePaths(line, basePath);

    // Escape MDX-unsafe syntax deterministically
    line = sanitizeLineForMdx(line);
    outLines.push(line);
  }

  const frontmatter = [
    '---',
    `docId: ${yamlQuote(docCfg.docId)}`,
    `slug: ${yamlQuote(docCfg.slug)}`,
    `pillar: ${yamlQuote(docCfg.pillar)}`,
    `pillarLabel: ${yamlQuote(docCfg.pillarLabel)}`,
    `docType: ${yamlQuote(docCfg.docType)}`,
    `docTypeLabel: ${yamlQuote(docCfg.docTypeLabel)}`,
    `title: ${yamlQuote(extractedTitle)}`,
    `subtitle: ${yamlQuote(subtitle)}`,
    `summary: ${yamlQuote(docCfg.summary)}`,
    `modelVersion: ${yamlQuote(resolvedModelVersion)}`,
    `releaseVersion: ${yamlQuote(docCfg.releaseVersion)}`,
    `pageCount: ${pdfMeta.pageCount}`,
    `pdfUrl: ${yamlQuote(`/pdfs/${docCfg.pdfFile}`)}`,
    `pdfFilename: ${yamlQuote(docCfg.pdfFile)}`,
    `pdfSizeBytes: ${pdfMeta.sizeBytes}`,
    `pdfSizeLabel: ${yamlQuote(pdfMeta.sizeLabel)}`,
    `markdownUrl: ${yamlQuote(mdMeta.url)}`,
    `markdownSizeLabel: ${yamlQuote(mdMeta.sizeLabel)}`,
    `audience: ${yamlQuote(docCfg.audience)}`,
    `sortOrder: ${docCfg.sortOrder}`,
    `hasMath: ${hasMath}`,
    `hasParaAnchors: ${hasParaAnchors}`,
    `zenodoDoi: ${yamlQuote(docCfg.zenodoDoi)}`,
    `zenodoUrl: ${yamlQuote(docCfg.zenodoUrl)}`,
    `sourceFile: ${yamlQuote(docCfg.sourceMd)}`,
    `lastSynced: ${yamlQuote(deterministicSyncTag)}`,
    '---',
    '',
    `{/* AUTO-GENERATED by scripts/sync-from-engine.mjs — DO NOT EDIT DIRECTLY. Single Source of Truth: delta-antigravity-engine (${docCfg.sourceMd}) */}`,
  ];

  if (usesDeltaChart) {
    frontmatter.push('', "import DeltaChart from '../../components/DeltaChart.astro';");
  }

  const fullMdx = `${frontmatter.join('\n')}\n\n${outLines.join('\n').trim()}\n`;
  return {
    mdx: fullMdx,
    meta: {
      docId: docCfg.docId,
      slug: docCfg.slug,
      webPath: `/documents/${docCfg.slug}/`,
      pillar: docCfg.pillar,
      pillarLabel: docCfg.pillarLabel,
      docType: docCfg.docType,
      docTypeLabel: docCfg.docTypeLabel,
      title: extractedTitle,
      subtitle,
      summary: docCfg.summary,
      modelVersion: resolvedModelVersion,
      releaseVersion: docCfg.releaseVersion,
      pageCount: pdfMeta.pageCount,
      pdfUrl: `/pdfs/${docCfg.pdfFile}`,
      pdfFilename: docCfg.pdfFile,
      pdfSizeBytes: pdfMeta.sizeBytes,
      pdfSizeLabel: pdfMeta.sizeLabel,
      markdownUrl: mdMeta.url,
      markdownSizeLabel: mdMeta.sizeLabel,
      audience: docCfg.audience,
      sortOrder: docCfg.sortOrder,
      hasMath,
      hasParaAnchors,
      usesDeltaChart,
      zenodoDoi: docCfg.zenodoDoi,
      zenodoUrl: docCfg.zenodoUrl,
      sourceFile: docCfg.sourceMd,
    },
  };
}

function main() {
  const { engineDir } = parseArgs(process.argv);
  if (!fs.existsSync(engineDir) || !fs.statSync(engineDir).isDirectory()) {
    console.error(`ERROR: Engine repository not found at ${engineDir}`);
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const stats = { added: [], updated: [], unchanged: [] };
  const stateHashes = {};

  // Read engine model_run_manifest.json for dynamic engine version & deterministic sync tag
  const engineManifestPath = path.join(engineDir, 'outputs/locked_tables/model_run_manifest.json');
  const engineManifest = JSON.parse(fs.readFileSync(engineManifestPath, 'utf8'));
  const activeEngineVersion = `v${engineManifest.engine_version}`;
  const deterministicSyncTag = `engine-${activeEngineVersion}`;

  // Read paragraph_index.json for verified ¶X.Y auto-linking
  const paraIndexPath = path.join(engineDir, 'outputs/paragraph_index.json');
  const paraIndex = JSON.parse(fs.readFileSync(paraIndexPath, 'utf8'));
  const validAnchors = new Set(Object.keys(paraIndex));

  // 1. Sync structured JSON files -> src/data/ (+ Chart.js specs -> public/charts/)
  for (const df of manifest.dataFiles) {
    const srcPath = path.join(engineDir, df.src);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing required data file: ${srcPath}`);
    }
    let rawText = fs.readFileSync(srcPath, 'utf8');
    if (df.src.endsWith('pp3_charts_spec.json') || df.src.endsWith('paragraph_index.json')) {
      rawText = normalizePublishedMarkdown(rawText);
    }
    const buf = Buffer.from(rawText, 'utf8');
    for (const destRel of df.dests) {
      writeIfChanged(path.join(REPO_ROOT, destRel), buf, stats, stateHashes);
    }
  }

  // 1B. Sync locked Markdown technical tables -> public/markdown/
  for (const tf of manifest.markdownTableFiles || []) {
    const srcPath = path.join(engineDir, tf.src);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing required markdown table file: ${srcPath}`);
    }
    const cleanTable = normalizePublishedMarkdown(fs.readFileSync(srcPath, 'utf8'));
    writeIfChanged(path.join(REPO_ROOT, tf.dest), Buffer.from(cleanTable, 'utf8'), stats, stateHashes);
  }

  // 2. Sync web-wide 300 DPI PNG charts (skip a4_print/) -> public/charts/
  const engineChartsDir = path.join(engineDir, 'outputs/locked_tables/charts');
  const chartEntries = fs
    .readdirSync(engineChartsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.png'))
    .map((entry) => entry.name)
    .sort();

  for (const pngName of chartEntries) {
    const srcPath = path.join(engineChartsDir, pngName);
    const destPath = path.join(REPO_ROOT, manifest.chartsPublicDir, pngName);
    writeIfChanged(destPath, fs.readFileSync(srcPath), stats, stateHashes);
  }

  // 3. Sync all 17 release PDFs -> public/pdfs/ and transform all 17 manuscripts -> src/content/documents/*.mdx
  const docsIndex = [];
  for (const docCfg of manifest.documents) {
    const pdfSrc = path.join(engineDir, 'outputs/release_pdfs', docCfg.pdfFile);
    if (!fs.existsSync(pdfSrc)) {
      throw new Error(`Missing expected release PDF: ${pdfSrc}`);
    }
    const pdfBuf = fs.readFileSync(pdfSrc);
    const pageCount = countPdfPages(pdfBuf, docCfg.pdfFile);
    const pdfDest = path.join(REPO_ROOT, manifest.pdfPublicDir, docCfg.pdfFile);
    writeIfChanged(pdfDest, pdfBuf, stats, stateHashes);

    const mdSrc = path.join(engineDir, docCfg.sourceMd);
    if (!fs.existsSync(mdSrc)) {
      throw new Error(`Missing expected canonical manuscript: ${mdSrc}`);
    }
    const rawMd = fs.readFileSync(mdSrc, 'utf8');
    const cleanPublicMd = normalizePublishedMarkdown(rawMd);
    const mdFilename = `${docCfg.docId}.md`;
    const mdBuf = Buffer.from(cleanPublicMd, 'utf8');
    const mdDest = path.join(REPO_ROOT, manifest.markdownPublicDir || 'public/markdown', mdFilename);
    writeIfChanged(mdDest, mdBuf, stats, stateHashes);

    const resolvedModelVersion =
      docCfg.modelVersion === 'from-manifest' ? activeEngineVersion : docCfg.modelVersion;

    const { mdx, meta } = transformMarkdownToMdx(rawMd, docCfg, {
      chartMapping: manifest.chartMapping,
      validAnchors,
      basePath: manifest.basePath,
      pdfMeta: {
        pageCount,
        sizeBytes: pdfBuf.length,
        sizeLabel: formatBytes(pdfBuf.length),
      },
      mdMeta: {
        url: `/markdown/${mdFilename}`,
        sizeLabel: formatBytes(mdBuf.length),
      },
      resolvedModelVersion,
      deterministicSyncTag,
    });

    const mdxDest = path.join(REPO_ROOT, manifest.contentDir, `${docCfg.slug}.mdx`);
    writeIfChanged(mdxDest, Buffer.from(mdx, 'utf8'), stats, stateHashes);
    docsIndex.push(meta);
  }

  // 4. Write deterministic documents-index.json
  const indexPayload = {
    schemaVersion: '1.0',
    releaseVersion: 'v1.0',
    engineVersion: activeEngineVersion,
    pillar1ModelVersion: activeEngineVersion,
    pillar2ModelVersion: activeEngineVersion,
    pillar3ModelVersion: activeEngineVersion,
    pillar4ModelVersion: activeEngineVersion,
    totalDocuments: docsIndex.length,
    totalParagraphAnchors: validAnchors.size,
    documents: docsIndex.sort((a, b) => a.sortOrder - b.sortOrder),
  };
  writeIfChanged(
    path.join(REPO_ROOT, manifest.dataDir, 'documents-index.json'),
    Buffer.from(`${JSON.stringify(indexPayload, null, 2)}\n`, 'utf8'),
    stats,
    stateHashes
  );

  // 5. Write deterministic sync-state.json (SHA-256 registry, sorted keys, zero volatile timestamps)
  const sortedHashes = Object.fromEntries(
    Object.entries(stateHashes).sort(([a], [b]) => a.localeCompare(b))
  );
  const syncStatePayload = {
    schemaVersion: '1.0',
    engineVersion: activeEngineVersion,
    totalTrackedFiles: Object.keys(sortedHashes).length,
    files: sortedHashes,
  };
  const syncStateDest = path.join(REPO_ROOT, manifest.dataDir, 'sync-state.json');
  const syncStateBuf = Buffer.from(`${JSON.stringify(syncStatePayload, null, 2)}\n`, 'utf8');
  const syncStateRel = path.relative(REPO_ROOT, syncStateDest).split(path.sep).join('/');
  if (!fs.existsSync(syncStateDest)) {
    fs.writeFileSync(syncStateDest, syncStateBuf);
    stats.added.push(syncStateRel);
  } else if (sha256(fs.readFileSync(syncStateDest)) !== sha256(syncStateBuf)) {
    fs.writeFileSync(syncStateDest, syncStateBuf);
    stats.updated.push(syncStateRel);
  } else {
    stats.unchanged.push(syncStateRel);
  }

  console.log(`Project DELTA Engine Sync (${activeEngineVersion}) from ${engineDir}`);
  console.log(`  PDFs synced:      ${manifest.documents.length}`);
  console.log(`  Web PNGs synced:  ${chartEntries.length}`);
  console.log(`  Data JSONs:       ${manifest.dataFiles.length} (+ documents-index.json, sync-state.json)`);
  console.log(`  MDX documents:    ${docsIndex.length} (${validAnchors.size} verified paragraph anchors)`);
  console.log(
    `  Diff summary:     added=${stats.added.length}, updated=${stats.updated.length}, unchanged=${stats.unchanged.length}`
  );
  if (stats.added.length > 0) {
    console.log(`  Added (${stats.added.length}):`);
    for (const f of stats.added) console.log(`    + ${f}`);
  }
  if (stats.updated.length > 0) {
    console.log(`  Updated (${stats.updated.length}):`);
    for (const f of stats.updated) console.log(`    ~ ${f}`);
  }
}

try {
  main();
} catch (err) {
  console.error(`SYNC FAILED: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
