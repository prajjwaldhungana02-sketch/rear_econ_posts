// Usage: node render.js <session-folder>
// The folder holds content.js (window.CONTENT) and, once the speaker sends one, photo.jpg.
// Slides are written there as slide-N-<type>.png. Fonts and the REAR Econ logo come from ../../aemm/template/assets.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]);
  const tmp = fs.mkdtempSync('/tmp/tlae-');
  fs.cpSync(path.join(__dirname, '..', '..', 'aemm', 'template', 'assets'), path.join(tmp, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'template.html'), path.join(tmp, 'index.html'));
  fs.copyFileSync(path.join(dir, 'content.js'), path.join(tmp, 'content.js'));
  for (const f of ['photo.jpg', 'photo.png']) if (fs.existsSync(path.join(dir, f))) fs.copyFileSync(path.join(dir, f), path.join(tmp, f));
  const names = { savedate: 'save-the-date', speaker: 'speaker', journey: 'journey', today: 'today', thanks: 'thanks' };
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } });
  await p.goto('file://' + tmp + '/index.html');
  await p.evaluate(() => document.fonts.ready);
  const types = await p.evaluate(() => window.CONTENT.slides.map(s => s.type));
  for (let i = 0; i < types.length; i++)
    await p.locator('#s' + (i + 1)).screenshot({ path: path.join(dir, `slide-${i + 1}-${names[types[i]]}.png`) });
  await b.close();
  console.log(`rendered ${types.length} slides to ${dir}`);
})();
