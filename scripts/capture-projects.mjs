import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const localRoot = resolve(process.argv[2]);
const out = resolve(process.argv[3]);
const types = { '.html':'text/html', '.mjs':'text/javascript', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.woff2':'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const path = resolve(localRoot, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)));
    const mime = types[extname(path).toLowerCase()];
    if (!path.startsWith(localRoot + sep) || !mime) { res.writeHead(404).end(); return; }
    const bytes = await readFile(path);
    res.writeHead(200, { 'Content-Type': mime }).end(bytes);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', args: ['--mute-audio'] });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
  await context.route('**/*', route => route.request().resourceType() === 'media' || /\.(mp3|ogg|wav|mp4)(\?|$)/i.test(route.request().url()) ? route.abort() : route.continue());
  const pages = [
    ['tta', 'https://shop-thetechacademy.vercel.app/'],
    ['jele', 'https://jelebarta.vercel.app/'],
    ['eldercam', 'https://elder-cam.vercel.app/'],
    ['patshala', 'http://127.0.0.1:' + server.address().port + '/'],
    ['resqbot-detail', 'https://resqbot-phi.vercel.app/'],
    ['myokotha-detail', 'https://www.myokotha.com/'],
    ['jump', 'https://jump-and-play-bd.vercel.app/#platform'],
  ];
  await Promise.all(pages.map(async ([id, url]) => {
    const page = await context.newPage();
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
      if (!response?.ok()) throw Error('HTTP ' + response?.status());
      await page.waitForTimeout(1700);
      if (id === 'jump') {
        const skip = page.getByRole('button', { name: 'Skip intro' });
        if (await skip.isVisible()) await skip.click();
        await page.locator('#platform').evaluate(section => section.scrollIntoView({ behavior: 'instant' }));
        await page.waitForTimeout(550);
      }
      await page.screenshot({ path: resolve(out, id + '.png'), animations: 'disabled' });
      if (id === 'tta') {
        await page.evaluate(() => window.scrollTo(0, 560));
        await page.waitForTimeout(550);
        await page.screenshot({ path: resolve(out, 'tta-detail.png'), animations: 'disabled' });
      }
      if (['patshala', 'jele', 'eldercam'].includes(id)) {
        await page.evaluate((section) => window.scrollTo(0, section === 'eldercam' ? 380 : 760), id);
        await page.waitForTimeout(600);
        await page.screenshot({ path: resolve(out, id + '-detail.png'), animations: 'disabled' });
      }
      console.log(id, await page.title());
    } catch (error) { console.error(id, error.message); process.exitCode = 1; }
    finally { await page.close(); }
  }));
} finally {
  await browser.close();
  server.close();
}
