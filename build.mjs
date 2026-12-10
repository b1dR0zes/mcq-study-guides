/*
 * Build: content/<subject>/subject.mjs
 *        content/<subject>/chNN/chapter.mjs
 *        content/<subject>/chNN/topics/*.mjs
 * -> dist/ (plain static HTML).
 *
 * Adding a subject, chapter or topic = adding those files. Nothing here changes.
 *
 *   node build.mjs            build
 *   node build.mjs --check    validate only
 *   node build.mjs --serve    build and serve on http://localhost:4173/
 *   node build.mjs --watch    rebuild when content, lib or src change (use with --serve)
 */
import { cp, mkdir, readdir, rm, writeFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(ROOT, 'content');
const DIST = path.join(ROOT, 'dist');
const ASSETS = path.join(ROOT, 'src', 'assets');
const args = new Set(process.argv.slice(2));

let stamp = Date.now();
async function load(file) {
  // Absolute Windows paths must go through a file:// URL. The query busts the module cache in watch mode.
  return (await import(pathToFileURL(file).href + '?v=' + stamp)).default;
}

async function dirs(p) {
  return (await readdir(p, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
}

let norm;
async function loadSite() {
  norm = await import(pathToFileURL(path.join(ROOT, 'lib', 'normalize.mjs')).href + '?v=' + stamp);
  const subjects = [];
  for (const sDir of await dirs(CONTENT)) {
    const sFile = path.join(CONTENT, sDir, 'subject.mjs');
    if (!(await stat(sFile).catch(() => null))) continue;
    const subject = { ...(await load(sFile)), slug: sDir, chapters: [] };
    for (const cDir of (await dirs(path.join(CONTENT, sDir))).filter((d) => /^ch\d+$/.test(d))) {
      const cFile = path.join(CONTENT, sDir, cDir, 'chapter.mjs');
      if (!(await stat(cFile).catch(() => null))) continue;
      const chapter = norm.normalizeChapter({ ...(await load(cFile)), slug: cDir, topics: [] });
      const tDir = path.join(CONTENT, sDir, cDir, 'topics');
      const files = (await readdir(tDir).catch(() => [])).filter((f) => f.endsWith('.mjs')).sort();
      for (const f of files) chapter.topics.push(norm.normalizeTopic({ ...(await load(path.join(tDir, f))), file: f }));
      // Keep topics in the chapter plan's order.
      const order = (chapter.plan || []).map((p) => p.slug);
      chapter.topics.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
      subject.chapters.push(chapter);
    }
    subject.chapters.sort((a, b) => a.number - b.number);
    subjects.push(subject);
  }
  subjects.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  return { subjects };
}

/*
 * Cross-links in content are written href="@chNN/topic-slug#anchor" (within the same subject).
 * They become relative links here, and every one is checked.
 */
const linkErrors = [];
function resolveLinks(dir, html, site) {
  return html.replace(/href="@([^"#]*)(#[^"]*)?"/g, (m, p, h = '') => {
    const subject = site.subjects.find((s) => dir === s.slug || dir.startsWith(s.slug + '/'));
    const [ch, tp] = p.split('/');
    const c = subject?.chapters.find((x) => x.slug === ch);
    const t = c?.topics.find((x) => x.slug === tp);
    if (!t || (h && !t.anchors.has(h.slice(1)))) linkErrors.push(`${dir}: broken cross-link @${p}${h}`);
    const to = `${subject?.slug}/${ch}`;
    const r = path.posix.relative('/' + dir, '/' + to) || '.';
    return `href="${r}/#${h ? `${tp}-${h.slice(1)}` : tp}"`;
  });
}

let SITE;
async function write(rel, html) {
  html = resolveLinks(rel, html, SITE);
  // Image paths written "@root/assets/..." in content become relative to the page.
  const up = path.posix.relative('/' + rel, '/');
  html = html.replace(/"@root\//g, `"${up ? up + '/' : './'}`);
  const file = path.join(DIST, ...rel.split('/').filter(Boolean), 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

async function build() {
  stamp = Date.now();
  const t0 = Date.now();
  const [{ validate }, pages, tools] = await Promise.all([
    import(pathToFileURL(path.join(ROOT, 'lib', 'validate.mjs')).href + '?v=' + stamp),
    import(pathToFileURL(path.join(ROOT, 'lib', 'pages.mjs')).href + '?v=' + stamp),
    import(pathToFileURL(path.join(ROOT, 'lib', 'tools.mjs')).href + '?v=' + stamp)
  ]);
  const cmp = await import(pathToFileURL(path.join(ROOT, 'lib', 'compounds.mjs')).href + '?v=' + stamp);
  const anl = await import(pathToFileURL(path.join(ROOT, 'lib', 'anions.mjs')).href + '?v=' + stamp);
  const site = (SITE = await loadSite());
  linkErrors.length = 0;
  const { errors, warnings } = validate(site);
  const { completeness } = await import(pathToFileURL(path.join(ROOT, 'lib', 'validate.mjs')).href + '?v=' + stamp);
  errors.push(...completeness(site));
  for (const w of warnings) console.warn('warning:', w);
  const { blueprintGaps } = await import(pathToFileURL(path.join(ROOT, 'lib', 'validate.mjs')).href + '?v=' + stamp);
  for (const g of blueprintGaps(site)) console.warn('blueprint:', g);
  if (errors.length) {
    for (const e of errors) console.error('error:', e);
    throw new Error(`${errors.length} content error(s). Nothing was built.`);
  }
  if (args.has('--check')) {
    console.log('Content OK.');
    return;
  }

  // Chemistry subjects: put each formula's name beside it (after validation, so checks see the source text).
  const { annotateSite } = await import(pathToFileURL(path.join(ROOT, 'lib', 'formulas.mjs')).href + '?v=' + stamp);
  annotateSite(site);

  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(ASSETS, path.join(DIST, 'assets'), { recursive: true });
  await writeFile(path.join(DIST, '.nojekyll'), '');
  const { searchIndex } = await import(pathToFileURL(path.join(ROOT, 'lib', 'search.mjs')).href + '?v=' + stamp);
  await writeFile(path.join(DIST, 'assets', 'search.json'), JSON.stringify(searchIndex(site)));

  let count = 0;
  await write('', pages.homePage(site)), count++;
  const { setSource } = await import(pathToFileURL(path.join(ROOT, 'lib', 'util.mjs')).href);
  for (const s of site.subjects) {
    setSource(s);
    await write(s.slug, pages.subjectPage(site, s)), count++;
    await write(`${s.slug}/exam`, tools.examPage(site, s)), count++;
    await write(`${s.slug}/flashcards`, tools.flashcardsPage(site, s)), count++;
    if (s.anions) {
      await write(`${s.slug}/anions`, anl.anionsPage(site, s)), count++;
      for (const d of anl.ANION_DRILLS) await write(`${s.slug}/${d.slug}`, anl.anionDrillPage(site, s, d)), count++;
    }
    if (s.compounds) {
      await write(`${s.slug}/compounds`, cmp.compoundsPage(site, s)), count++;
      for (const d of cmp.COMPOUND_DRILLS) await write(`${s.slug}/${d.slug}`, cmp.compoundDrillPage(site, s, d)), count++;
    }
    if (s.lawDrill) for (const d of tools.LAW_DRILLS) await write(`${s.slug}/${d.slug}`, tools.lawDrillPage(site, s, d)), count++;
    for (const c of s.chapters) {
      await write(`${s.slug}/${c.slug}`, pages.chapterPage(site, s, c)), count++;
      for (const [f, fn] of [['summary', 'summaryPage'], ['recall', 'recallPage'], ['quiz', 'chapterQuizPage']]) await write(`${s.slug}/${c.slug}/${f}`, tools[fn](site, s, c)), count++;
      await write(`${s.slug}/${c.slug}/coverage`, pages.redirectPage('../', 'Chapter')), count++;
      for (const t of c.topics) {
        // Topics are sections of the chapter page now; old topic URLs forward there.
        await write(`${s.slug}/${c.slug}/${t.slug}`, pages.redirectPage(`../#${t.slug}`, t.title, t.slug)), count++;
        await write(`${s.slug}/${c.slug}/${t.slug}/practice`, pages.redirectPage('../../quiz/', 'Chapter quiz')), count++;
      }
    }
  }
  setSource(null);
  if (linkErrors.length) {
    for (const e of new Set(linkErrors)) console.error('error:', e);
    throw new Error(`${linkErrors.length} broken cross-link(s).`);
  }
  console.log(`Built ${count} pages in ${Date.now() - t0} ms.`);
}

try {
  await build();
} catch (e) {
  console.error(e.stack);
  if (!args.has('--watch')) process.exit(1);
}

if (args.has('--serve')) {
  const { serve } = await import(pathToFileURL(path.join(ROOT, 'lib', 'serve.mjs')).href);
  serve(DIST, Number(process.env.PORT) || 4173);
}

if (args.has('--watch')) {
  let timer;
  const again = () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e.message)), 150);
  };
  for (const d of [CONTENT, path.join(ROOT, 'lib'), path.join(ROOT, 'src')]) watch(d, { recursive: true }, again);
  console.log('Watching content/, lib/ and src/ for changes.');
}
