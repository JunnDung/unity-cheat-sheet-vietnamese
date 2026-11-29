import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const docsDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(docsDir, '..');

const errors = [];
const warnings = [];

function walk(dir, filterFn) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterFn));
    } else if (!filterFn || filterFn(full)) {
      results.push(full);
    }
  }
  return results;
}

function docsifySlug(headingText) {
  return headingText
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function githubSlug(headingText) {
  return headingText
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
    .replace(/ /g, '-');
}

function collectHeadings(mdContent, slugFn) {
  const slugs = new Set();
  const counts = new Map();
  let inCode = false;
  for (const line of mdContent.split(/\r?\n/)) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^#{1,6}\s+(.+)$/);
    if (!m) continue;
    const base = slugFn(m[1]);
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
  }
  return slugs;
}

const markdownLinkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
const docsifyHashHrefRegex = /href=["']#\/([^"'#?]+)(?:#([^"']+))?["']/g;
const localAssetRefRegex = /(?:href|src)=["'](assets\/[^"']+)["']/g;

function stripCodeBlocks(content) {
  return content.replace(/```[\s\S]*?```/g, '');
}

function checkDocsifyHtmlRoutes(filePath) {
  const relFile = path.relative(repoRoot, filePath);
  const content = stripCodeBlocks(fs.readFileSync(filePath, 'utf8'));

  for (const match of content.matchAll(docsifyHashHrefRegex)) {
    const route = match[1].replace(/\/+$/, '');
    if (!route) continue;
    const candidate = route.endsWith('.md')
      ? path.join(docsDir, route)
      : path.join(docsDir, `${route}.md`);
    if (!fs.existsSync(candidate)) {
      errors.push(`[Broken Docsify route] ${relFile} -> #/${route}`);
    }
  }
}

function checkIndexHtmlAssets() {
  const indexPath = path.join(docsDir, 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  for (const match of html.matchAll(localAssetRefRegex)) {
    const assetRel = match[1];
    const assetAbs = path.join(docsDir, assetRel);
    if (!fs.existsSync(assetAbs)) {
      errors.push(`[Missing asset] docs/index.html -> ${assetRel}`);
    }
  }
  checkDocsifyHtmlRoutes(indexPath);
}

function checkLinksInFile(filePath, isDocsifyFile) {
  const relFile = path.relative(repoRoot, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const stripped = stripCodeBlocks(content);
  const slugFn = isDocsifyFile ? docsifySlug : githubSlug;
  const selfHeadings = collectHeadings(content, slugFn);

  for (const match of stripped.matchAll(markdownLinkRegex)) {
    const rawTarget = match[1].trim().split(/\s+/)[0];
    if (!rawTarget || /^(https?:|mailto:|tel:)/i.test(rawTarget)) continue;

    if (rawTarget.startsWith('#')) {
      const anchor = decodeURIComponent(rawTarget.slice(1));
      if (!selfHeadings.has(anchor)) {
        errors.push(`[Broken self-anchor] ${relFile} -> ${rawTarget}`);
      }
      continue;
    }

    const [targetPath, anchorPart] = rawTarget.split('#');
    const baseDir = path.dirname(filePath);
    const resolved = path.resolve(baseDir, targetPath);

    if (!fs.existsSync(resolved)) {
      errors.push(`[Missing file] ${relFile} -> ${rawTarget}`);
      continue;
    }

    if (anchorPart && resolved.endsWith('.md')) {
      const targetContent = fs.readFileSync(resolved, 'utf8');
      const targetHeadings = collectHeadings(targetContent, docsifySlug);
      const anchor = decodeURIComponent(anchorPart);
      if (!targetHeadings.has(anchor)) {
        errors.push(`[Broken anchor] ${relFile} -> ${rawTarget} (expected one of: ${[...targetHeadings].slice(0, 6).join(', ')})`);
      }
    }
  }
}

function checkCodeQuality(filePath) {
  const relFile = path.relative(repoRoot, filePath);
  const content = fs.readFileSync(filePath, 'utf8');

  if (/\bDebug\.log\b/.test(content)) {
    errors.push(`[C# typo] ${relFile} contains 'Debug.log' instead of 'Debug.Log'`);
  }
  if (/=\s*Vector3\(/.test(content)) {
    errors.push(`[C# typo] ${relFile} contains '= Vector3(' missing 'new'`);
  }
  if (content.includes('../../../Patterns/')) {
    errors.push(`[Broken relative link] ${relFile} contains '../../../Patterns/'`);
  }
}

const mdFiles = walk(repoRoot, (p) => p.endsWith('.md'));
for (const file of mdFiles) {
  const isDocsify = file.startsWith(docsDir + path.sep);
  checkLinksInFile(file, isDocsify);
  if (isDocsify) {
    checkDocsifyHtmlRoutes(file);
  }
  checkCodeQuality(file);
}

checkIndexHtmlAssets();

const csFiles = walk(path.join(repoRoot, 'Patterns'), (p) => p.endsWith('.cs'));
for (const file of csFiles) {
  checkCodeQuality(file);
}

// Check that every doc file under docs/ (excluding README, _sidebar, tbd) is linked in _sidebar.md
const sidebarContent = fs.readFileSync(path.join(docsDir, '_sidebar.md'), 'utf8');
const docMdFiles = walk(docsDir, (p) => p.endsWith('.md'));
for (const docFile of docMdFiles) {
  const relFromDocs = path.relative(docsDir, docFile).replace(/\\/g, '/');
  if (relFromDocs === 'README.md' || relFromDocs === '_sidebar.md' || relFromDocs.startsWith('tbd-to-be-documented/')) {
    continue;
  }
  if (!sidebarContent.includes(`(${relFromDocs})`) && !sidebarContent.includes(`(${relFromDocs}#`)) {
    warnings.push(`[Orphan doc] docs/${relFromDocs} is not linked in docs/_sidebar.md`);
  }
}

console.log(`Checked ${mdFiles.length} Markdown files and ${csFiles.length} C# files.`);
if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length > 0) {
  console.error(`\nErrors (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('All documentation checks passed!');
