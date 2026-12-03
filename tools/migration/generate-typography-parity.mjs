import fs from 'node:fs';
import path from 'node:path';

export function writeTypographyParity(root = path.resolve(import.meta.dirname, '..', '..')) {
  const appCssPath = path.join(root, 'assets/css/app.css');
  const outputPath = path.join(root, 'assets/css/components/typography-parity.css');
  const appCss = fs.readFileSync(appCssPath, 'utf8');

  function selectorGroupsFor(fontSizeTokens) {
    const groups = new Set();

    for (const token of fontSizeTokens) {
      let offset = 0;
      while ((offset = appCss.indexOf(token, offset)) !== -1) {
        const start = appCss.lastIndexOf(':is(', offset);
        const end = appCss.indexOf(')', start);
        if (start !== -1 && end !== -1 && end < offset) groups.add(appCss.slice(start, end + 1));
        offset += token.length;
      }
    }

    return [...groups];
  }

  const minimumSelectors = selectorGroupsFor([
    'font-size: var(--text-xs)',
    'font-size: var(--text-sm)',
    'font-size: 10px',
    'font-size: 11px',
    'font-size: 13px',
  ]);
  const bodySelectors = selectorGroupsFor(['font-size: var(--text-base)']);

  const header = `/*\n * Typography parity layer.\n * Generated from converted CSS aliases by tools/migration/generate-typography-parity.mjs.\n * It preserves the live reference site's final type-scale overrides without Tailwind classes.\n */\n`;
  const rules = [
    `${bodySelectors.join(',\n')} {\n  font-size: var(--font-size-body);\n}\n`,
    `${minimumSelectors.join(',\n')} {\n  font-size: var(--font-size-min);\n}\n`,
  ].join('\n');

  fs.writeFileSync(outputPath, `${header}\n${rules}`);
  console.log(`Wrote ${minimumSelectors.length} minimum-size selector groups and ${bodySelectors.length} body-size selector groups.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) writeTypographyParity();
