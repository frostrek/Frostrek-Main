/**
 * prerender.mjs — Build-time prerendering for Frostrek SPA
 *
 * Runs AFTER `vite build`. Launches a local static server on dist/,
 * visits every route with headless Puppeteer, captures the fully-rendered
 * HTML, and writes it back as static .html files so crawlers get real content.
 *
 * Usage: node prerender.mjs
 */

import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, copyFileSync } from 'fs';
import { join, extname, dirname } from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, 'dist');
const PRERENDER_CACHE_DIR = join(__dirname, 'prerender-pages');
const PORT = 4173;
const isStagingBuild =
  process.env.STAGING_NOINDEX === 'true' ||
  process.env.VITE_STAGING_NOINDEX === 'true' ||
  process.env.RENDER_GIT_BRANCH === 'v2-new-design-staging' ||
  (process.env.RENDER_EXTERNAL_HOSTNAME || '').endsWith('.onrender.com');

function normalizeRobotsMeta(html, forceNoindex) {
  const robotsRegex = /<meta[^>]*\bname=["']robots["'][^>]*>/gi;
  const matches = html.match(robotsRegex);
  let out = html;
  if (matches && matches.length > 1) {
    const lastIdx = matches.length - 1;
    let idx = 0;
    out = out.replace(robotsRegex, (match) => {
      const keep = idx === lastIdx;
      idx++;
      return keep ? match : '';
    });
  }
  if (forceNoindex) {
    if (/<meta[^>]*\bname=["']robots["'][^>]*>/i.test(out)) {
      out = out.replace(/<meta[^>]*\bname=["']robots["'][^>]*>/gi, '<meta data-rh="true" data-staging-noindex="true" name="robots" content="noindex, nofollow" />');
    } else {
      out = out.replace('</head>', '  <meta data-rh="true" data-staging-noindex="true" name="robots" content="noindex, nofollow" />\n</head>');
    }
  }
  return out;
}

// Extract blog post slugs dynamically from resources.ts
const resourcesContent = readFileSync(join(__dirname, 'src/data/resources.ts'), 'utf8');
const dynamicBlogSlugs = [...resourcesContent.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => `/resources/blog/${m[1]}`);

// ─── All routes to prerender (synced with App.tsx) ──────────────────
const routes = [
  '/',
  '/about',
  '/schedule-demo',
  '/audit',
  '/contact',
  '/experience',
  '/resources/faq',
  '/resources/blog',
  '/resources/blog/why-ai-agents-fail-in-real-businesses',
  '/resources/blog/how-to-choose-ai-development-company-india',
  '/resources/blog/shopify-ai-search-visibility-india',
  '/resources/blog/ai-development-cost-in-india',
  '/resources/case-studies',
  '/privacy-policy',
  '/terms-and-conditions',
  // Products
  '/products/hiyring',
  '/products/vedashi-ecommerce',
  '/products/tosmi-ai',
  '/products/vettedge',

  // Solutions
  '/solutions/ai-consulting',
  '/solutions/custom-software-ai-integration',
  '/solutions/website-development',
  '/solutions/managed-ai-workforce',
  '/solutions/fintech-custom-wallets',
  '/solutions/multivendor-dashboard',
  '/solutions/manufacturing-intelligence',
  '/solutions/ai-agents',
  '/solutions/voice-ai',
  '/solutions/llm-model-training',
  '/solutions/llm-evaluation-rlhf',
  '/solutions/ai-visibility',
  // Error fallback page
  '/404',
  // Dynamic Blog posts
  ...dynamicBlogSlugs
];

// ─── MIME types for the static server ───────────────────────────────
const MIME = {
  '.html': 'text/html',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.woff2':'font/woff2',
  '.gif':  'image/gif',
  '.ico':  'image/x-icon',
  '.txt':  'text/plain',
  '.xml':  'application/xml',
};

/**
 * Spin up a minimal static file server that serves dist/ and falls
 * back to index.html for SPA routes (mimicking production behavior).
 */
function startServer() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let urlPath = decodeURIComponent(req.url.split('?')[0]);
      let filePath = join(DIST, urlPath);

      // SPA routes without file extension should ALWAYS receive the fresh index_template.html
      if (!extname(filePath)) {
        filePath = join(DIST, 'index_template.html');
      }

      if (!existsSync(filePath)) {
        filePath = join(DIST, 'index_template.html');
      }

      try {
        const content = readFileSync(filePath);
        const ext = extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(content);
      } catch {
        res.writeHead(404);
        res.end('Not Found');
      }
    });

    server.listen(0, () => {
      const port = server.address().port;
      console.log(`  ✓ Static server running on http://localhost:${port}`);
      resolve({ server, port });
    });
  });
}

/**
 * Prerender a single route: navigate Puppeteer to the URL, wait for
 * React to render, then capture the full HTML and write it to disk.
 */
async function prerenderRoute(browser, route, port) {
  const page = await browser.newPage();

  if (isStagingBuild) {
    await page.evaluateOnNewDocument(() => {
      window.__STAGING_NOINDEX__ = true;
    });
  }

  // Block heavy resources and third-party trackers that crawlers don't need
  // and that block network idle indefinitely
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    const type = req.resourceType();
    
    if (
      ['image', 'media', 'font'].includes(type) ||
      url.includes('googletagmanager.com') ||
      url.includes('google-analytics.com') ||
      url.includes('doubleclick.net') ||
      url.includes('facebook.net') ||
      url.includes('hotjar.com') ||
      url.includes('frosty-widget.js') ||
      url.includes('frostyagent.com')
    ) {
      req.abort();
    } else {
      req.continue();
    }
  });

  const url = `http://localhost:${port}${route}`;

  try {
    // Navigate with domcontentloaded (fast — doesn't wait for all resources)
    await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });

    // Wait for JS chunks to load (lazy imports). Use a lenient timeout —
    // some pages have persistent connections (GSAP, chatbot) that never
    // fully idle, so networkidle0 would hang forever.
    try {
      await page.waitForNetworkIdle({ timeout: 5000 });
    } catch {
      // Ignore — proceed with what's loaded
    }

    // Wait for Suspense lazy loading to finish:
    // The spinner (.animate-spin) must be gone AND real content must exist.
    // This prevents capturing the Suspense fallback (spinner) instead of
    // the actual page component.
    try {
      await page.waitForFunction(() => {
        const root = document.getElementById('root');
        if (!root) return false;
        const hasLoader = !!root.querySelector('.animate-spin');
        if (hasLoader) return false;
        const hasH1 = !!root.querySelector('h1');
        const hasArticle = !!root.querySelector('article');
        const hasSections = (root.querySelectorAll('section') || []).length >= 2;
        return hasH1 || hasArticle || hasSections;
      }, { timeout: 10000 });
    } catch {
      // Proceed anyway — page may have rendered without an h1
    }

    // Short delay for react-helmet-async to inject <head> meta tags
    await new Promise(r => setTimeout(r, 300));

    // Capture the full document HTML
    let html = await page.content();

    // ── Validation: ensure we didn't capture the wrong page ──────
    // For non-root routes, verify the HTML contains route-specific content.
    // If the wrong page was captured (e.g. homepage instead of blog post),
    // retry with a longer wait.
    if (route !== '/') {
      const routeSegments = route.split('/').filter(Boolean);
      const lastSegment = routeSegments[routeSegments.length - 1];
      const words = lastSegment.replace(/-/g, ' ');
      const hasCanonical = html.includes(route);
      const hasRelevantContent = words.split(' ').some(w =>
        w.length > 3 && html.toLowerCase().includes(w.toLowerCase())
      );
      
      if (!hasCanonical && !hasRelevantContent) {
        console.warn(`  ⚠ ${route} — wrong content captured, retrying...`);
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        try { await page.waitForNetworkIdle({ timeout: 8000 }); } catch {}
        await new Promise(r => setTimeout(r, 2000));
        html = await page.content();
      }
    } else {
      const hasH1 = html.includes('<h1');
      const hasConnectionLost = html.includes('Connection Lost');
      if (!hasH1 || hasConnectionLost) {
        console.warn(`  ⚠ ${route} — Error boundary or missing h1 detected, retrying...`);
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        try { await page.waitForNetworkIdle({ timeout: 8000 }); } catch {}
        await new Promise(r => setTimeout(r, 2000));
        html = await page.content();
      }
    }

    // Determine output path
    let outDir, outFile, flatFile;
    if (route === '/') {
      outDir = DIST;
      outFile = join(DIST, 'index.html');
    } else {
      outDir = join(DIST, route.slice(1));
      outFile = join(outDir, 'index.html');
      flatFile = join(DIST, `${route.slice(1)}.html`);
    }

    // Create directory if needed
    if (!existsSync(outDir)) {
      mkdirSync(outDir, { recursive: true });
    }

    // Mark the root div as prerendered so React can hydrate
    let finalHtml = html.replace(
      '<div id="root">',
      '<div id="root" data-prerendered="true">'
    );

    // Add data-rh="true" to tags generated by react-helmet-async so the client-side hydration
    // deduplicates them properly instead of appending new tags.
    finalHtml = finalHtml.replace(/<title>/g, '<title data-rh="true">');
    finalHtml = finalHtml.replace(/<meta (name="(description|keywords|robots|twitter:[^"]+)"|property="og:[^"]+")/g, '<meta data-rh="true" $1');
    finalHtml = finalHtml.replace(/<link(?![^>]*data-rh="true")(?=[^>]*\srel=["']canonical["'])[^>]*>/gi, (match) => {
      return match.replace('<link', '<link data-rh="true"');
    });
    finalHtml = finalHtml.replace(/<script(?![^>]*data-rh="true")(?=[^>]*\stype=["']application\/ld\+json["'])[^>]*>/gi, (match) => {
      return match.replace('<script', '<script data-rh="true"');
    });

    // ── Move all JSON-LD schemas into <head> and deduplicate for non-JS crawlers ──────
    // Non-JS crawlers (search engine bots, AI scrapers) read schema from <head>
    // directly without executing client-side scripts.
    // In React 19, Helmet leaves script tags inside the body/root.
    // We extract all JSON-LD script tags, deduplicate them, and inject cleanly into <head>.
    const ldJsonRegex = /<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi;
    const ldJsonScripts = [];
    const seenSchemaIds = new Set();
    const seenSchemaContents = new Set();

    finalHtml = finalHtml.replace(ldJsonRegex, (match) => {
      const tagged = match.includes('data-rh="true"') ? match : match.replace('<script', '<script data-rh="true"');
      
      const idMatch = tagged.match(/\sid=["']([^"']+)["']/i);
      const contentMatch = tagged.match(/>([\s\S]*?)<\/script>/i);
      const scriptId = idMatch ? idMatch[1] : null;
      const scriptContent = contentMatch ? contentMatch[1].trim().replace(/\s+/g, ' ') : '';

      if (scriptId) {
        if (seenSchemaIds.has(scriptId)) {
          return ''; // Strip duplicate by ID
        }
        seenSchemaIds.add(scriptId);
      }

      if (scriptContent) {
        if (seenSchemaContents.has(scriptContent)) {
          return ''; // Strip duplicate by content
        }
        seenSchemaContents.add(scriptContent);
      }

      ldJsonScripts.push(tagged);
      return '';
    });
    if (ldJsonScripts.length > 0) {
      finalHtml = finalHtml.replace('</head>', `  ${ldJsonScripts.join('\n  ')}\n</head>`);
    }

    // ── Deduplicate canonical tags ──────────────────────────────────
    // Puppeteer captures the page after react-helmet-async has injected
    // its canonical into the <head>. If the template already had one, or
    // if Helmet appended a duplicate, we end up with multiple canonicals.
    // Keep only ONE canonical tag (prefer the one with id="canonical-url" or the page-specific one).
    const canonicalRegex = /<link[^>]*rel=["']canonical["'][^>]*>/gi;
    const canonicalMatches = finalHtml.match(canonicalRegex);
    if (canonicalMatches && canonicalMatches.length > 1) {
      let targetIndex = canonicalMatches.findLastIndex(tag => tag.includes('id="canonical-url"'));
      if (targetIndex === -1) {
        targetIndex = canonicalMatches.length - 1;
      }
      let idx = 0;
      finalHtml = finalHtml.replace(canonicalRegex, (match) => {
        const keep = (idx === targetIndex);
        idx++;
        return keep ? match : '';
      });
    }

    // ── Deduplicate meta description tags ──────────────────────────
    const descRegex = /<meta[^>]*name=["']description["'][^>]*>/gi;
    const descMatches = finalHtml.match(descRegex);
    if (descMatches && descMatches.length > 1) {
      let lastIdx = descMatches.length - 1;
      let dIdx = 0;
      finalHtml = finalHtml.replace(descRegex, (match) => {
        const keep = (dIdx === lastIdx);
        dIdx++;
        return keep ? match : '';
      });
    }

    // ── Deduplicate title tags ──────────────────────────────────────
    const titleRegex = /<title[^>]*>[\s\S]*?<\/title>/gi;
    const titleMatches = finalHtml.match(titleRegex);
    if (titleMatches && titleMatches.length > 1) {
      let lastTitleIdx = titleMatches.length - 1;
      let tIdx = 0;
      finalHtml = finalHtml.replace(titleRegex, (match) => {
        const keep = (tIdx === lastTitleIdx);
        tIdx++;
        return keep ? match : '';
      });
    }

    // ── Strip Inline Styles ─────────────────────────────────────────
    // Strips inline style="" attributes injected by Framer Motion during SSR.
    // The SEO tool flags any inline style as an error.
    // Framer Motion re-injects necessary styles on the client side during hydration.
    finalHtml = finalHtml.replace(/\sstyle="[^"]*"/gi, '');

    // ── Clean up dynamic third-party widgets from static HTML ───────
    // The chatbot widget must be mounted live on client browsers.
    // Any prerendered shell or script tag prevents client re-initialization.
    finalHtml = finalHtml.replace(/<div id="frosty-widget-root"[^>]*>[\s\S]*?<\/div>/gi, '');
    finalHtml = finalHtml.replace(/<script[^>]*frosty-widget\.js[^>]*><\/script>/gi, '');
    finalHtml = normalizeRobotsMeta(finalHtml, isStagingBuild);

    writeFileSync(outFile, finalHtml, 'utf-8');

    // Also cache to git-tracked PRERENDER_CACHE_DIR for environments without Chromium (Vercel).
    // Never overwrite git-tracked cache with staging-only noindex markup.
    let cacheOutDir, cacheOutFile, cacheFlatFile;
    if (!isStagingBuild) {
      if (route === '/') {
        cacheOutDir = PRERENDER_CACHE_DIR;
        cacheOutFile = join(PRERENDER_CACHE_DIR, 'index.html');
      } else {
        cacheOutDir = join(PRERENDER_CACHE_DIR, route.slice(1));
        cacheOutFile = join(cacheOutDir, 'index.html');
        cacheFlatFile = join(PRERENDER_CACHE_DIR, `${route.slice(1)}.html`);
      }

      if (!existsSync(cacheOutDir)) {
        mkdirSync(cacheOutDir, { recursive: true });
      }
      writeFileSync(cacheOutFile, finalHtml, 'utf-8');
    }
    
    // Also write a flat .html file for AWS Amplify / S3 clean URL compatibility
    if (flatFile) {
      // Ensure the directory for the flat file exists (e.g. /resources/ for /resources/faq.html)
      const flatDir = join(DIST, route.slice(1).split('/').slice(0, -1).join('/'));
      if (!existsSync(flatDir)) {
        mkdirSync(flatDir, { recursive: true });
      }
      writeFileSync(flatFile, finalHtml, 'utf-8');

      if (!isStagingBuild && cacheFlatFile) {
        const cacheFlatDir = join(PRERENDER_CACHE_DIR, route.slice(1).split('/').slice(0, -1).join('/'));
        if (!existsSync(cacheFlatDir)) {
          mkdirSync(cacheFlatDir, { recursive: true });
        }
        writeFileSync(cacheFlatFile, finalHtml, 'utf-8');
      }
    }
    
    console.log(`  ✓ ${route}`);
  } catch (err) {
    console.error(`  ✗ ${route} — ${err.message}`);
  } finally {
    await page.close();
  }
}

/**
 * Synchronize static prerendered HTML files from source to destination.
 * Automatically aligns the main bundle script and stylesheet hashes with the current Vite build.
 */
function syncPrerenderCache(sourceDir, targetDir, templateHtml) {
  if (!existsSync(sourceDir)) return 0;

  const freshModuleScript = templateHtml.match(/<script type="module" crossorigin src="\/assets\/index-[^"]+\.js"><\/script>/i)?.[0];
  const freshCssLink = templateHtml.match(/<link rel="stylesheet" crossorigin href="\/assets\/index-[^"]+\.css">/i)?.[0];

  let count = 0;
  function walk(currentDir) {
    const entries = readdirSync(currentDir);
    for (const entry of entries) {
      const srcPath = join(currentDir, entry);
      const relPath = srcPath.slice(sourceDir.length + 1);
      const destPath = join(targetDir, relPath);
      const stat = statSync(srcPath);

      if (stat.isDirectory()) {
        if (!existsSync(destPath)) {
          mkdirSync(destPath, { recursive: true });
        }
        walk(srcPath);
      } else if (entry.endsWith('.html')) {
        let content = readFileSync(srcPath, 'utf-8');

        // Update main module script tag if hashes differ
        if (freshModuleScript) {
          content = content.replace(
            /<script type="module" crossorigin(?:="")? src="\/assets\/index-[^"]+\.js"><\/script>/i,
            freshModuleScript
          );
        }
        // Update main CSS link tag if hashes differ
        if (freshCssLink) {
          content = content.replace(
            /<link rel="stylesheet" crossorigin(?:="")? href="\/assets\/index-[^"]+\.css">/i,
            freshCssLink
          );
        }

        if (isStagingBuild) {
          content = normalizeRobotsMeta(content, true);
        }
        const destDir = dirname(destPath);
        if (!existsSync(destDir)) {
          mkdirSync(destDir, { recursive: true });
        }
        writeFileSync(destPath, content, 'utf-8');
        count++;
      }
    }
  }

  walk(sourceDir);
  return count;
}

// ─── Main ───────────────────────────────────────────────────────────
async function main() {
  console.log('\n🔧 Frostrek Prerenderer\n');
  console.log(`  Routes to prerender: ${routes.length}`);

  // Create a backup of the original index.html to use as the clean SPA fallback.
  // This MUST happen before any browser launch attempt so that Vercel's rewrite
  // to /index_template.html always has a file to serve, even if prerendering is skipped.
  const indexFile = join(DIST, 'index.html');
  const templateFile = join(DIST, 'index_template.html');
  if (existsSync(indexFile)) {
    writeFileSync(templateFile, readFileSync(indexFile, 'utf-8'), 'utf-8');
    console.log('  ✓ index_template.html created');
  }

  const { server, port } = await startServer();

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      protocolTimeout: 60000, // Prevent CDP protocol timeouts
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });
  } catch (launchErr) {
    console.warn(`\n  ⚠ Could not launch browser: ${launchErr.message}`);
    
    if (existsSync(PRERENDER_CACHE_DIR)) {
      console.log('  📦 Restoring prerendered pages from prerender-pages/ into dist/ for Vercel/CI environment...');
      const templateHtml = existsSync(templateFile) ? readFileSync(templateFile, 'utf-8') : '';
      const restored = syncPrerenderCache(PRERENDER_CACHE_DIR, DIST, templateHtml);
      console.log(`  ✅ Successfully deployed ${restored} prerendered pages into dist/!\n`);
    } else {
      console.warn('  ⏭ Skipping prerendering (prerender-pages cache not found).\n');
      if (!existsSync(join(DIST, '404.html')) && existsSync(templateFile)) {
        writeFileSync(join(DIST, '404.html'), readFileSync(templateFile, 'utf-8'), 'utf-8');
      }
    }
    server.close();
    return;
  }

  console.log('  ✓ Puppeteer launched\n');
  console.log('  Prerendering routes:\n');

  const startTime = Date.now();

  // Process routes sequentially to avoid overwhelming the system
  for (const route of routes) {
    await prerenderRoute(browser, route, port);
  }

  // Ensure 404.html exists for static hosts / Vercel fallback
  const fallback404 = join(DIST, '404.html');
  const cache404 = join(PRERENDER_CACHE_DIR, '404.html');
  if (existsSync(fallback404) && !isStagingBuild && !existsSync(cache404)) {
    if (!existsSync(PRERENDER_CACHE_DIR)) {
      mkdirSync(PRERENDER_CACHE_DIR, { recursive: true });
    }
    copyFileSync(fallback404, cache404);
  } else if (!existsSync(fallback404) && existsSync(cache404)) {
    copyFileSync(cache404, fallback404);
    if (isStagingBuild) {
      writeFileSync(fallback404, normalizeRobotsMeta(readFileSync(fallback404, 'utf-8'), true), 'utf-8');
    }
  } else if (!existsSync(fallback404) && existsSync(templateFile)) {
    writeFileSync(fallback404, normalizeRobotsMeta(readFileSync(templateFile, 'utf-8'), isStagingBuild), 'utf-8');
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n  ✅ Done! ${routes.length} routes prerendered in ${elapsed}s\n`);

  await browser.close();
  server.close();
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});

