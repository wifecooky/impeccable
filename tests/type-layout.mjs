// Synthetic, offline samples. Never assumes a particular system CJK font is installed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {inspectType, assertRenderedFonts, assertTextGrowth} from '../skills/impeccable/scripts/inspect-type.mjs';

const patch = readFileSync(new URL('../patch.md', import.meta.url), 'utf8');
for (const title of ['One text role', 'Enlarged text', 'Displaced controls']) {
  const section = patch.split(/^### /m).find(s => s.startsWith(title));
  assert(section, 'Missing rule for ' + title);
  for (const part of ['Cause', 'Fix', 'Verify']) assert(section.includes('**' + part + ':**'), title + ' needs ' + part);
}

const require = createRequire(import.meta.url);
const {chromium} = process.env.PLAYWRIGHT ? await import(process.env.PLAYWRIGHT) :
  require(require.resolve('playwright', {paths: [
    process.cwd(), fileURLToPath(new URL('../../skills/desktop-to-mobile/scripts/', import.meta.url))
  ]}));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}, hasTouch: true, locale: 'zh-CN'});
  await page.route('**/*', route => route.abort());
  const selectors = ['#zh', '#en', '#year'];
  await page.setContent(`<!doctype html><html lang="zh-CN"><style>
    :root {font:16px/1.4 system-ui,sans-serif} body {margin:0}
    strong {font-size:1.125rem} button {font:inherit}
    main {position:relative} main button {position:absolute; width:44px; height:44px; top:12px}
    #moved {left:0; transform:translateX(120px)} #peer {left:230px}
    #name {position:absolute; width:4.25em; right:54px; top:0; white-space:nowrap; background:white}
  </style><strong id="zh">进化树</strong> <strong id="en">Model</strong> <strong id="year">2026</strong>
  <i hidden>hidden</i><output></output>
  <main><button id="moved">A</button><button id="peer">B<span id="name">Model B</span></button></main>
  <script>document.onclick = e => document.querySelector('output').value = e.target.closest('button').id</script>`);

  // The label widens with the text. The buttons themselves never overlap.
  const tapMoved = async () => {
    const a = await page.locator('#moved').boundingBox();
    const b = await page.locator('#peer').boundingBox();
    assert(a.x + a.width <= b.x);
    await page.locator('output').evaluate(el => { el.value = ''; });
    await page.touchscreen.tap(a.x + a.width / 2, a.y + a.height / 2);
    return page.locator('output').textContent();
  };
  assert.equal(await tapMoved(), 'moved');

  const normal = await inspectType(page, selectors);
  const names = sample => sample.fonts.map(font => font.familyName);
  const reference = Object.fromEntries(selectors.map(s => [s, names(normal[s])]));
  for (const s of selectors) {
    assert.equal(normal[s].family, normal['#zh'].family);
    assert(normal[s].fonts.every(font => font.familyName && font.glyphCount > 0));
  }
  await assert.rejects(inspectType(page, ['strong']), /Expected one sample/);
  await assert.rejects(inspectType(page, ['i']), /No visible text/);

  // A shorthand overrides only the digits. Compare rendered families against the
  // clean control on this machine, without treating a CJK fallback as a defect.
  await page.addStyleTag({content: '#year {font:18px monospace}'});
  const wrong = await inspectType(page, selectors);
  assert.throws(() => assertRenderedFonts(wrong, reference), /#year used unexpected font/);
  await page.addStyleTag({content: '#year {font-family:inherit}'});
  const fixedSize = await inspectType(page, selectors);
  assertRenderedFonts(fixedSize, reference);
  await page.addStyleTag({content: ':root {font-size:20px}'});
  const stuck = await inspectType(page, selectors);
  assert.throws(() => assertTextGrowth(normal, stuck), /#year did not grow/);
  await page.addStyleTag({content: '#year {font-size:1.125rem}'});
  const larger = await inspectType(page, selectors);
  assertTextGrowth(normal, larger);
  await page.addStyleTag({content: ':root {font-size:24px}'});
  const largest = await inspectType(page, selectors);
  assertTextGrowth(larger, largest);
  assertRenderedFonts(largest, reference);

  // At 150% the neighbouring label intercepts the same tap until it moves down.
  assert.equal(await tapMoved(), 'peer');
  await page.addStyleTag({content: '#name {top:100%; right:0}'});
  assert.equal(await tapMoved(), 'moved');
  console.log('PASS rendered families, growth at 125% and 150%, displaced tap and rule structure');
} finally {
  await browser.close();
}
