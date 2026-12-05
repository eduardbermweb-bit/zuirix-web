import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(root, 'docs');
const filesUnder = (dir, suffixes) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? filesUnder(path, suffixes) : suffixes.some((suffix) => path.endsWith(suffix)) ? [path] : [];
});
const htmlFiles = filesUnder(site, ['.html']);
const cssFiles = filesUnder(join(site, 'assets/css'), ['.css']);
const jsFiles = filesUnder(join(site, 'assets/js'), ['.js']);
const idPattern = /\bid=["']([^"']+)["']/g;
const attrPattern = /\b(?:src|href|poster)=["']([^"']+)["']/g;

for (const required of ['index.html', '404.html', 'privacy.html', 'CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml', 'assets/brand/favicon.svg']) {
  assert.ok(statSync(join(site, required), { throwIfNoEntry: false })?.isFile(), `missing public deployment file: docs/${required}`);
}
assert.equal(readFileSync(join(site, 'CNAME'), 'utf8').trim(), 'zuirix.com', 'unexpected CNAME');
assert.equal(filesUnder(site, ['.md']).length, 0, 'technical Markdown must stay outside the public asset root');
const wrangler = JSON.parse(readFileSync(join(root, 'wrangler.jsonc'), 'utf8'));
assert.equal(wrangler.name, 'zuirix-web');
assert.equal(wrangler.assets?.directory, './docs', 'Workers must serve only docs/');
assert.equal(wrangler.assets?.not_found_handling, '404-page');
assert.deepEqual(wrangler.previews, {}, 'Wrangler preview configuration is required and intentionally has no bindings');
const responseHeaders = readFileSync(join(site, '_headers'), 'utf8');
assert.match(responseHeaders, /Content-Security-Policy: default-src 'self'/);
assert.match(responseHeaders, /frame-src https:\/\/tally\.so/);
assert.match(responseHeaders, /https:\/\/release-web-v2-clean\.zuirix\.com\/\*/);
assert.match(responseHeaders, /X-Robots-Tag: noindex/);
assert.doesNotMatch(responseHeaders, /Strict-Transport-Security/i, 'do not set HSTS before production HTTPS is verified');
for (const duplicate of ['index.html', 'style.css', 'script.js']) {
  assert.equal(statSync(join(root, duplicate), { throwIfNoEntry: false }), undefined, `duplicate root site file remains: ${duplicate}`);
}

for (const htmlPath of htmlFiles) {
  const html = readFileSync(htmlPath, 'utf8');
  assert.doesNotMatch(html, /\sstyle\s*=/i, `inline style attribute in ${relative(root, htmlPath)}`);
  assert.doesNotMatch(html, /<style\b/i, `inline style block in ${relative(root, htmlPath)}`);
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(attrs) || /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    assert.equal(body.trim(), '', `inline executable script in ${relative(root, htmlPath)}`);
  }
  const ids = [...html.matchAll(idPattern)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `duplicate HTML id in ${relative(root, htmlPath)}`);
  for (const [, reference] of html.matchAll(attrPattern)) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(reference)) continue;
    const [path, fragment] = reference.split('#');
    const localPath = decodeURIComponent(path.replace(/^\//, ''));
    const mappedPath = !localPath || localPath.endsWith('/') ? `${localPath}index.html` : localPath;
    const target = resolve(path.startsWith('/') ? site : dirname(htmlPath), mappedPath);
    assert.ok(target.startsWith(`${site}/`), `reference escapes docs: ${reference}`);
    assert.ok(statSync(target, { throwIfNoEntry: false })?.isFile(), `missing HTML resource: ${relative(root, htmlPath)} -> ${reference}`);
    if (fragment && target.endsWith('.html')) {
      const targetIds = readFileSync(target, 'utf8').match(idPattern) || [];
      assert.ok(targetIds.some((id) => id.includes(`id="${fragment}"`) || id.includes(`id='${fragment}'`)), `missing fragment: ${reference}`);
    }
    if (fragment && target.endsWith('.svg')) {
      const targetIds = readFileSync(target, 'utf8').match(idPattern) || [];
      assert.ok(targetIds.some((id) => id.includes(`id="${fragment}"`) || id.includes(`id='${fragment}'`)), `missing SVG fragment: ${reference}`);
    }
  }
}

for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || `JavaScript syntax failed: ${relative(root, file)}`);
}

for (const file of cssFiles) {
  const css = readFileSync(file, 'utf8');
  assert.equal((css.match(/{/g) || []).length, (css.match(/}/g) || []).length, `unbalanced CSS braces in ${relative(root, file)}`);
  for (const [, reference] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (/^(?:https?:|data:|#)/i.test(reference)) continue;
    const target = resolve(dirname(file), reference);
    assert.ok(target.startsWith(`${site}/`), `CSS URL escapes docs: ${reference}`);
    assert.ok(statSync(target, { throwIfNoEntry: false })?.isFile(), `missing CSS resource: ${relative(root, file)} -> ${reference}`);
  }
}

const jsText = jsFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
assert.doesNotMatch(jsText, /innerHTML/);
assert.doesNotMatch(jsText, /(?:location\.search|URLSearchParams|fetch\s*\()/, 'no URL parameter or network data ingestion is expected');
const svgFiles = filesUnder(join(site, 'assets'), ['.svg']);
for (const file of svgFiles) {
  const svg = readFileSync(file, 'utf8');
  assert.doesNotMatch(svg, /<script\b|<foreignObject\b|\bon[a-z]+\s*=|javascript:/i, `unsafe active SVG content in ${relative(root, file)}`);
}
assert.equal(statSync(join(root, 'assets'), { throwIfNoEntry: false }), undefined, 'duplicate root assets remain');
assert.equal(statSync(join(root, 'prototypes', 'lex-birth'), { throwIfNoEntry: false }), undefined, 'duplicate root Lex birth prototype remains');
const lex = readFileSync(join(site, 'assets/js/lex.js'), 'utf8');
assert.match(lex, /buttons\.length !== 9/);
const mock = readFileSync(join(root, 'prototypes/contact-mock/index.html'), 'utf8');
assert.match(mock, /Simulación completada\. Ningún dato fue enviado ni almacenado/);
assert.doesNotMatch(mock, /\bfetch\s*\(|localStorage|mailto:/);
const workflow = readFileSync(join(root, '.github/workflows/validate.yml'), 'utf8');
assert.match(workflow, /pull_request:/);
assert.match(workflow, /workflow_dispatch:/);
assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
assert.match(workflow, /actions\/checkout@[0-9a-f]{40}/);
assert.match(workflow, /actions\/setup-node@[0-9a-f]{40}/);
assert.match(workflow, /persist-credentials:\s*false/);
assert.doesNotMatch(workflow, /\bdeploy\b|pages-build-deployment|upload-pages-artifact|deploy-pages/i);
const dependabot = readFileSync(join(root, '.github/dependabot.yml'), 'utf8');
assert.match(dependabot, /package-ecosystem:\s*github-actions/);
console.log(`Static checks passed: ${htmlFiles.length} HTML pages, ${cssFiles.length} CSS files, ${jsFiles.length} ES modules, local links/resources, single docs root, SVG safety, and Lex/form contracts.`);
