import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = 'http://127.0.0.1:8781/';
const outputDir = process.env.ZUIRIX_QA_DIR || path.join(homedir(), 'Downloads', 'Zuirix-Web-v2-QA');
const preset = process.env.LIGHTHOUSE_PRESET === 'desktop' ? 'desktop' : 'mobile';
const reportPath = path.join(outputDir, `lighthouse-${preset}.json`);
await mkdir(outputDir, { recursive: true });

const server = spawn('python3', ['-m', 'http.server', '8781', '--bind', '127.0.0.1', '--directory', path.join(root, 'docs')], {
  cwd: root,
  stdio: 'ignore',
});

try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(url);
      ready = response.ok;
      if (ready) break;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!ready) throw new Error('El servidor local en 127.0.0.1:8781 no quedó disponible.');

  const cli = path.join(root, 'node_modules', '.bin', 'lighthouse');
  const chromePath = chromium.executablePath();
  const presetArgs = preset === 'desktop' ? ['--preset=desktop'] : [];
  const child = spawn(cli, [url, ...presetArgs, '--output=json', `--output-path=${reportPath}`, '--quiet', '--chrome-flags=--headless'], {
    cwd: root,
    env: { ...process.env, CHROME_PATH: chromePath },
    stdio: 'inherit',
  });
  const code = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', resolve);
  });
  if (code !== 0) throw new Error(`Lighthouse terminó con código ${code}.`);

  const report = JSON.parse(await readFile(reportPath, 'utf8'));
  const audits = report.audits;
  console.log(JSON.stringify({
    url: report.finalDisplayedUrl,
    fetchedAt: report.fetchTime,
    formFactor: report.configSettings?.formFactor,
    preset,
    throttling: report.configSettings?.throttlingMethod,
    scores: Object.fromEntries(Object.entries(report.categories).map(([key, value]) => [key, value.score === null ? null : Math.round(value.score * 100)])),
    metrics: Object.fromEntries(['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'speed-index'].map((key) => [key, audits[key]?.displayValue ?? null])),
    networkRequests: audits['network-requests']?.details?.items?.length ?? null,
    totalTransferBytes: audits['total-byte-weight']?.numericValue ?? null,
    reportPath,
  }, null, 2));
} finally {
  server.kill('SIGTERM');
}
