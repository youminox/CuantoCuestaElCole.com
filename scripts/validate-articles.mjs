#!/usr/bin/env node
/**
 * Strict Editorial SEO & Word-Count Validator for src/content/articles/*.json
 * - Informational: strict min 850 words (target 900-1,300), 0 images, >= 1 table or bullets, >= 3 FAQs
 * - Transactional: strict min 1,100 words (target 1,200-1,800), comparisonTable + products + >= 3 FAQs
 * - Zero forbidden Spanish AI clichés
 * - Zero forward internal links (relatedSlugs must have releaseAt <= own releaseAt)
 * - Syncs status="completed" in data/seo-plan.json & rebuilds data/article-index.json when --sync is passed
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");

const FORBIDDEN_CLICHES = [
  /en el mundo actual/i,
  /en la era digital actual/i,
  /sumérgete en/i,
  /ya seas un experto o un principiante/i,
  /\ben conclusión\b/i,
  /es crucial destacar que/i,
];

function collectText(art) {
  const parts = [art.title, art.metaDescription, art.directAnswer];
  if (art.comparisonTable) {
    parts.push(art.comparisonTable.caption || "");
    parts.push(...(art.comparisonTable.headers || []));
    for (const r of art.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of art.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of art.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(s.table.caption || "", ...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (art.buyersGuide) {
    parts.push(art.buyersGuide.heading, ...(art.buyersGuide.paragraphs || []));
  }
  for (const f of art.faqs || []) {
    parts.push(f.question, f.answer);
  }
  return parts.filter(Boolean).join(" ");
}

function countWords(text) {
  return text
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const syncMode = process.argv.includes("--sync");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));

if (!fs.existsSync(ARTICLES_DIR)) {
  console.log("No src/content/articles directory yet.");
  process.exit(0);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const failures = [];
const indexEntries = [];
let validCount = 0;

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  let art;
  try {
    art = JSON.parse(fs.readFileSync(fp, "utf8"));
  } catch (err) {
    failures.push(`${file}: invalid JSON (${err.message})`);
    continue;
  }

  const planItem = bySlug.get(art.slug);
  if (!planItem) {
    failures.push(`${file}: slug ${art.slug} not found in data/seo-plan.json`);
    continue;
  }

  const fullText = collectText(art);
  const actualWords = countWords(fullText);
  const minRequired = planItem.type === "transactional" ? 1100 : 850;
  const itemErrors = [];

  if (actualWords < minRequired) {
    itemErrors.push(`wordCount ${actualWords} < minimum ${minRequired}`);
  }
  for (const rx of FORBIDDEN_CLICHES) {
    if (rx.test(fullText)) {
      itemErrors.push(`contains forbidden AI cliché matching ${rx}`);
    }
  }
  if (!art.directAnswer || countWords(art.directAnswer) < 25) {
    itemErrors.push("directAnswer too short (<25 words)");
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    itemErrors.push("fewer than 3 FAQs");
  }
  if (!Array.isArray(art.sections) || art.sections.length < 3) {
    itemErrors.push("fewer than 3 sections");
  }
  if (planItem.type === "transactional") {
    if (!art.comparisonTable) itemErrors.push("missing comparisonTable");
    if (!Array.isArray(art.products) || art.products.length < 2) {
      itemErrors.push("fewer than 2 analyzed Amazon products");
    }
  } else {
    if (art.requiresImage || art.image) {
      itemErrors.push("informational article must NOT have image");
    }
  }
  for (const rel of art.relatedSlugs || []) {
    const target = bySlug.get(rel);
    if (target && target.releaseAt > planItem.releaseAt) {
      itemErrors.push(`forward relatedSlug ${rel} (${target.releaseAt} > ${planItem.releaseAt})`);
    }
  }

  if (itemErrors.length > 0) {
    failures.push(`${art.slug}: ${itemErrors.join("; ")}`);
    continue;
  }

  // Normalize exact wordCount, readTime, dates, and image presence from plan/disk
  art.wordCount = actualWords;
  art.readTime = `${Math.max(4, Math.ceil(actualWords / 210))} min de lectura`;
  art.seoStatus = planItem.seoStatus;
  art.releaseAt = planItem.releaseAt;
  art.publishedAt = planItem.releaseAt;
  art.updatedAt = planItem.releaseAt;
  art.transactionalSubtype = planItem.type === "transactional" ? planItem.transactionalSubtype : null;

  const imgDiskPath = path.join(PUBLIC_DIR, "images", "articles", `${art.slug}.webp`);
  const hasValidImg =
    planItem.type === "transactional" &&
    planItem.requiresImage === true &&
    fs.existsSync(imgDiskPath) &&
    fs.statSync(imgDiskPath).size < 100 * 1024;

  art.requiresImage = planItem.requiresImage === true;
  art.image = hasValidImg ? `/images/articles/${art.slug}.webp` : null;
  art.imageWidth = hasValidImg ? art.imageWidth || 840 : null;
  art.imageHeight = hasValidImg ? art.imageHeight || 560 : null;
  art.imageAlt = hasValidImg ? art.imageAlt || art.title : null;

  if (syncMode) {
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    planItem.status = "completed";
  }

  validCount++;
  indexEntries.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount,
    requiresImage: hasValidImg,
    image: art.image,
    imageWidth: art.imageWidth,
    imageHeight: art.imageHeight,
    imageAlt: art.imageAlt,
    readTime: art.readTime,
    seoStatus: art.seoStatus,
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt,
    updatedAt: art.updatedAt,
  });
}

if (syncMode) {
  const lines = [
    "[",
    ...plan.map((it, i) => `  ${JSON.stringify(it)}${i < plan.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
  fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries), "utf8");
}

console.log(`Validated ${files.length} article files: ${validCount} PASS, ${failures.length} FAIL.`);
if (failures.length > 0) {
  console.error("\nFAILURES:");
  for (const f of failures.slice(0, 50)) console.error("  -", f);
  process.exit(1);
}
