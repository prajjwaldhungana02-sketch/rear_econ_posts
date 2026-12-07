// Usage: node classic-render.js <session-folder>
// Renders the classic (TLAE 5 look) posters listed in content.js classic.slides as classic-N-<type>.png.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]);
  const tmp = fs.mkdtempSync('/tmp/tlae-classic-');
  fs.cpSync(path.join(__dirname, '..', '..', 'aemm', 'template', 'assets'), path.join(tmp, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'classic.html'), path.join(tmp, 'index.html'));
  fs.copyFileSync(path.join(dir, 'content.js'), path.join(tmp, 'content.js'));
  for (const f of ['photo.jpg', 'photo.png']) if (fs.existsSync(path.join(dir, f))) fs.copyFileSync(path.join(dir, f), path.join(tmp, f));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 1100 } });
  await p.goto('file://' + tmp + '/index.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => [...document.images].every(i => i.complete));
  const types = await p.evaluate(() => (window.CONTENT.classic || {}).slides || ['speaker']);
  for (let i = 0; i < types.length; i++)
    await p.locator('#s' + (i + 1)).screenshot({ path: path.join(dir, `classic-${i + 1}-${types[i]}.png`) });
  await b.close();
  console.log(`rendered ${types.length} classic posters to ${dir}`);
})();
