// Free: Facebook page cover (1640x720) and VK community cover (1920x768) for Primerka4man, in the PortretPro cover
// style (_smm/assets/facebook-page/lady/build-formats.mjs): white page, Playfair title with an italic line, grey
// sub-line, black pill, the photo melting into the page. Photo = the approved avatar picture (no new generation).
//   node _development/__primerkaPro/primerka4man/covers/build-covers.mjs        (repo root; needs Edge)
// Safe zones are the ones measured for PortretPro (_smm/ACCOUNTS.md): Facebook - a computer shows y 48-672, the phone
// app y 20-617 with the status bar to y ~190, round buttons at x < 195 and x > 1140 (y 284-409), the avatar over
// x < 420, y > 548. VK - everything that matters inside x 320-1600, y 142-625.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = process.cwd();
const require = createRequire(path.join(ROOT, 'package.json'));
const sharp = require('sharp');
const { chromium } = require('playwright-core');
const HERE = path.join(ROOT, '_development/__primerkaPro/primerka4man/covers');
const SRC = path.join(ROOT, '_development/__primerkaPro/primerka4man/avatar/avatar-2026-12-09-2048.png');
const F8 = path.join(ROOT, '_smm/video_projects/project-8-glasses-5-shapes/video/assets/fonts');
const FI = path.join(ROOT, '_smm/assets/facebook-page/lady/fonts');
const url = p => 'file:///' + p.replace(/\\/g, '/');
const INK = '#1b1917', PAGE = 250;

// The photo's backdrop is light grey (228-245), with a soft vignette. Lift it to the page white - but only where a
// pixel is bright AND neutral (backdrop, white cloth), so skin, hair and the coloured knits keep their tones:
// 228 and up becomes exactly the page colour, and the lift fades out below 205 and for anything with colour in it.
{
  const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const ss = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lift = v => Math.min(PAGE, v * PAGE / 228);   // never brighter than the page, or the photo shows as a lighter box
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], bl = data[i + 2], mn = Math.min(r, g, bl), mx = Math.max(r, g, bl);
    const w = ss(mn, 205, 228) * (1 - ss(mx - mn, 10, 26));
    if (!w) continue;
    data[i] = Math.round(r + (lift(r) - r) * w); data[i + 1] = Math.round(g + (lift(g) - g) * w); data[i + 2] = Math.round(bl + (lift(bl) - bl) * w);
  }
  await sharp(data, { raw: info }).jpeg({ quality: 95 }).toFile(path.join(HERE, 'trio-light.jpg'));
}

// The group in the photo (fractions of the 2048 square): centre x 0.52, hair top 0.185, outer sleeves 0.14 / 0.91.
const GX = 0.52, HAIR = 0.185;
const photo = (S, cx, hairY, fade = 70) => {
  const left = cx - GX * S, top = hairY - HAIR * S;
  const m = `linear-gradient(to right, transparent 0, #000 ${fade}px, #000 calc(100% - ${fade}px), transparent 100%), linear-gradient(to bottom, transparent 0, #000 ${fade}px)`;
  return `<img src="${url(path.join(HERE, 'trio-light.jpg'))}" alt="" style="position:absolute;left:${left}px;top:${top}px;width:${S}px;height:${S}px;max-width:none;-webkit-mask-image:${m};mask-image:${m};-webkit-mask-composite:source-in;mask-composite:intersect" />`;
};
const page = (W, H, body) => `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>
@font-face { font-family: 'Playfair Display'; src: url('${url(path.join(F8, 'PlayfairDisplay.woff2'))}') format('woff2'); font-weight: 400 900; font-style: normal; }
@font-face { font-family: 'Playfair Display'; src: url('${url(path.join(FI, 'PlayfairDisplay-Italic-cyrillic.woff2'))}') format('woff2'); font-weight: 400 900; font-style: italic; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: 'Playfair Display'; src: url('${url(path.join(FI, 'PlayfairDisplay-Italic-latin.woff2'))}') format('woff2'); font-weight: 400 900; font-style: italic; unicode-range: U+0000-00FF; }
@font-face { font-family: 'Tilda Sans'; src: url('${url(path.join(F8, 'TildaSans-Medium.woff2'))}') format('woff2'); font-weight: 500; }
@font-face { font-family: 'Tilda Sans'; src: url('${url(path.join(F8, 'TildaSans-Semibold.woff2'))}') format('woff2'); font-weight: 600; }
html, body { margin: 0; } body { width: ${W}px; height: ${H}px; background: rgb(${PAGE},${PAGE},${PAGE}); position: relative; overflow: hidden; color: ${INK}; }
.ttl { position: absolute; font-family: 'Playfair Display', serif; font-weight: 600; letter-spacing: -0.012em; white-space: nowrap; z-index: 2; }
.ttl em { font-style: italic; font-weight: 500; }
.sub { position: absolute; font-family: 'Tilda Sans', sans-serif; font-weight: 500; color: #6b665f; white-space: nowrap; z-index: 2; }
.url { position: absolute; font: 600 31px/40px 'Tilda Sans', sans-serif; letter-spacing: .03em; color: #fff; background: ${INK}; padding: 11px 32px 13px; border-radius: 999px; white-space: nowrap; z-index: 2; }
</style></head><body>${body}</body></html>`;

const T1 = 'Мужские образы', T2 = 'с ценами', SUB = 'Что надеть и с чем носить', PILL = 'primerkapro.ru';
const formats = {
  'fb-cover': [1640, 720, page(1640, 720, `
${photo(800, 925, 200)}
<div class="ttl" style="left:198px;top:190px;font-size:54px;line-height:62px">${T1.replace(' ', '<br>')}<br><em>${T2}</em></div>
<div class="sub" style="left:201px;top:388px;font-size:26px;line-height:36px">${SUB}</div>
<div class="url" style="left:198px;top:440px">${PILL}</div>`)],
  'vk-cover': [1920, 768, page(1920, 768, `
${photo(900, 1235, 158)}
<div class="ttl" style="left:338px;top:170px;font-size:72px;line-height:82px">${T1.replace(' ', '<br>')}<br><em>${T2}</em></div>
<div class="sub" style="left:340px;top:432px;font-size:27px;line-height:38px">${SUB}</div>
<div class="url" style="left:338px;top:494px">${PILL}</div>`)],
};

const browser = await chromium.launch({ channel: 'msedge' });
for (const [name, [W, H, html]] of Object.entries(formats)) {
  const pg = await browser.newPage({ viewport: { width: W, height: H } });
  const f = path.join(HERE, name + '.html');
  fs.writeFileSync(f, html);
  await pg.goto(url(f));
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: path.join(HERE, name + '.jpg'), type: 'jpeg', quality: 94 });
  await pg.close();
  console.log(name, `${W}x${H}`);
}
await browser.close();

// Previews. Facebook: the phone app's view (y 20-617) with grey shapes where its status bar, round buttons and the
// avatar sit, and the computer's view (y 48-672). VK: whole + the central band (y 142-625) with the x 320-1600 marks.
{
  const fb = path.join(HERE, 'fb-cover.jpg');
  const ui = Buffer.from(`<svg width="1640" height="597" xmlns="http://www.w3.org/2000/svg"><rect width="1640" height="170" fill="#000" opacity=".10"/><g fill="#555" opacity=".8"><circle cx="110" cy="326" r="62"/><circle cx="1210" cy="326" r="62"/><circle cx="1365" cy="326" r="62"/><circle cx="1520" cy="326" r="62"/></g><circle cx="215" cy="728" r="200" fill="#ddd" stroke="#fff" stroke-width="10"/></svg>`);
  const phone = await sharp(await sharp(fb).extract({ left: 0, top: 20, width: 1640, height: 597 }).composite([{ input: ui, left: 0, top: 0 }]).toBuffer()).resize(960).toBuffer();   // sharp composites AFTER a resize in the same pipeline, so two steps
  const pc = await sharp(fb).extract({ left: 0, top: 48, width: 1640, height: 624 }).resize(960).toBuffer();
  await sharp({ create: { width: 1000, height: 20 + 349 + 20 + 365 + 20, channels: 3, background: '#cfcfcf' } })
    .composite([{ input: phone, left: 20, top: 20 }, { input: pc, left: 20, top: 389 }]).jpeg({ quality: 90 }).toFile(path.join(HERE, 'preview-fb.jpg'));
  const vk = path.join(HERE, 'vk-cover.jpg');
  const marks = Buffer.from(`<svg width="1920" height="483" xmlns="http://www.w3.org/2000/svg"><g stroke="#e11" stroke-width="3" stroke-dasharray="10 8"><line x1="320" y1="0" x2="320" y2="483"/><line x1="1600" y1="0" x2="1600" y2="483"/></g></svg>`);
  const whole = await sharp(vk).resize(960).toBuffer();
  const band = await sharp(await sharp(vk).extract({ left: 0, top: 142, width: 1920, height: 483 }).composite([{ input: marks, left: 0, top: 0 }]).toBuffer()).resize(960).toBuffer();
  await sharp({ create: { width: 1000, height: 384 + 242 + 60, channels: 3, background: '#cfcfcf' } })
    .composite([{ input: whole, left: 20, top: 20 }, { input: band, left: 20, top: 424 }]).jpeg({ quality: 90 }).toFile(path.join(HERE, 'preview-vk.jpg'));
}
console.log('previews');
