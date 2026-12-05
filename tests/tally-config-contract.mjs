import assert from 'node:assert/strict';

const elements = new Map([
  ['#business-email', { getAttribute: () => 'mailto:hola@zuirix.com' }],
  ['#business-whatsapp', { getAttribute: () => 'https://wa.me/50769715647' }],
  ['meta[name="tally-form-url"]', { content: 'https://tally.so/r/ladp2p' }],
]);
globalThis.document = { querySelector: (selector) => elements.get(selector) ?? null };

const { contactConfig, resolveTallyForm } = await import('../docs/assets/js/contact-config.js');
const html = await import('node:fs').then(({ readFileSync }) => readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8'));
assert.equal(contactConfig.emailHref, 'mailto:hola@zuirix.com');
assert.equal(contactConfig.whatsappHref, 'https://wa.me/50769715647');
assert.equal(contactConfig.tallyFormUrl, 'https://tally.so/r/ladp2p', 'the verified official form is configured');
assert.deepEqual(resolveTallyForm(), {
  embedUrl: 'https://tally.so/embed/ladp2p?dynamicHeight=1',
  directUrl: 'https://tally.so/r/ladp2p',
});
assert.deepEqual(resolveTallyForm('https://tally.so/r/AbC123'), {
  embedUrl: 'https://tally.so/embed/AbC123?dynamicHeight=1',
  directUrl: 'https://tally.so/r/AbC123',
});
assert.deepEqual(resolveTallyForm('https://tally.so/embed/AbC123'), {
  embedUrl: 'https://tally.so/embed/AbC123?dynamicHeight=1',
  directUrl: 'https://tally.so/r/AbC123',
});
for (const invalid of [
  'http://tally.so/r/AbC123',
  'https://tally.com/r/AbC123',
  'https://tally.so/r/AbC123?email=private@example.com',
  'https://tally.so/r/AbC123#fragment',
  'https://tally.so/other/AbC123',
  'javascript:alert(1)',
]) assert.equal(resolveTallyForm(invalid), null, `rejects unsafe Tally URL: ${invalid}`);
for (const approvedPrice of ['$150', '$280', 'Desde $450']) assert.ok(html.includes(approvedPrice), `shows approved price ${approvedPrice}`);
assert.match(html, /Solicitar propuesta gratuita/);
assert.match(html, /Precios base confirmados; se ajustan según presupuesto y alcance/);
assert.match(html, /business-whatsapp[\s\S]*?https:\/\/wa\.me\/50769715647/);
console.log('Tally integration contract passed: canonical contacts, verified official URL, strict host/path allowlist, and safe rejection cases.');
