// Pass a Playwright Chromium Page and unique selectors for visible text samples.
// Choose separate Chinese, Latin and digit runs to attribute glyphs to a script.
// Example: const samples = await inspectType(page, ['#title', '#model', '#year']);
import assert from 'node:assert/strict';

export async function inspectType(page, selectors) {
  assert(Array.isArray(selectors) && selectors.length, 'Select visible text samples');
  const session = await page.context().newCDPSession(page);
  try {
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const styles = await page.evaluate(async selectors => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return selectors.map(selector => {
        const nodes = document.querySelectorAll(selector);
        if (nodes.length !== 1) throw Error('Expected one sample for ' + selector + ', got ' + nodes.length);
        const el = nodes[0], css = getComputedStyle(el);
        if (!el.textContent.trim() || !el.getClientRects().length || css.visibility !== 'visible')
          throw Error('No visible text for ' + selector);
        return {selector, family: css.fontFamily, px: parseFloat(css.fontSize)};
      });
    }, selectors);
    const {root} = await session.send('DOM.getDocument', {depth: 0});
    const result = {};
    for (const {selector, family, px} of styles) {
      const {nodeId} = await session.send('DOM.querySelector', {nodeId: root.nodeId, selector});
      assert(nodeId, 'Sample disappeared during inspection ' + selector);
      const {fonts} = await session.send('CSS.getPlatformFontsForNode', {nodeId});
      const used = fonts.filter(font => font.glyphCount > 0);
      assert(used.length, 'No rendered glyphs for ' + selector);
      result[selector] = {family, px, fonts: used};
    }
    return result;
  } finally {
    await session.detach();
  }
}

// Use the same visible roles at one viewport. Omit intentionally fixed-size roles.
export function assertTextGrowth(before, after, selectors = Object.keys(before)) {
  assert(selectors.length, 'Select text expected to grow');
  for (const selector of selectors) {
    const start = before[selector]?.px, end = after[selector]?.px;
    assert(end > start, selector + ' did not grow (' + start + 'px → ' + end + 'px)');
  }
}

// Set approved platform family names per sample and test environment.
// A missing primary font may legitimately send different scripts to different faces.
export function assertRenderedFonts(samples, allowed) {
  assert(Object.keys(allowed).length, 'Supply expected families per sample');
  for (const [selector, names] of Object.entries(allowed)) {
    assert(samples[selector]?.fonts.length, 'Missing glyph sample ' + selector);
    assert(Array.isArray(names) && names.length, 'Missing approved families for ' + selector);
    for (const {familyName} of samples[selector].fonts) {
      assert(names.includes(familyName), selector + ' used unexpected font ' + familyName);
    }
  }
}
