#!/usr/bin/env node
// تصدير قالب الريل أو الفيديو (HTML بحركة حتمية) إلى MP4 (H.264 yuv420p، 30fps) بلا صوت، أو مع ملف صوت يختاره المستخدم.
// من حزمة «سكينة: مهارة الواجهات الإسلامية» لـ م. ريم الفضلي (iconReem).
//
// المتطلبات (يثبتها المستخدم بنفسه، ولا تُضمَّن في الحزمة):
//   1) Node.js 18 أو أحدث.
//   2) puppeteer أو puppeteer-core:   npm i puppeteer      (ينزّل Chrome معه)
//                                     npm i puppeteer-core (ومعه مسار Chrome في --chrome أو CHROME_PATH)
//   3) ffmpeg في PATH (أو --ffmpeg أو FFMPEG_PATH).
//
// الاستعمال:
//   node tools/reel-export/export-reel.mjs --html templates/reel-vertical.html --duration 15 --out reel.mp4
//   node tools/reel-export/export-reel.mjs --html templates/reel-horizontal.html --duration 30 --out video.mp4 --audio music.mp3
//
// المعاملات:
//   --html <مسار>        قالب الريل (الافتراضي templates/reel-vertical.html)
//   --duration <ثواني>   مدة المقطع (الافتراضي من بيانات القالب). 15 أو 30 أو 45 أو 60 يوافقها 3 أو 5 أو 7 أو 9 مشاهد
//   --width / --height   الأبعاد (الافتراضي من القالب: 1080×1920 أو 1920×1080)
//   --fps <رقم>          الافتراضي 30
//   --theme <velvet|ivory|dark>
//   --out <مسار>         ملف MP4 الناتج (الافتراضي reel.mp4)
//   --audio <مسار>       اختياري: ملف صوت يضمّه (يُقصّ على مدة المقطع، ويُخفَّت آخره ثانية)
//   --chrome <مسار>      مسار Chrome عند استعمال puppeteer-core
//   --ffmpeg <مسار>      مسار ffmpeg
//   --force              يتجاوز أخطاء المحتوى (مثل مشهد آية بلا مصدر). لا يُنصح به.
// متغيرات بيئة اختيارية: PUPPETEER_MODULE (مجلد وحدة puppeteer)، CHROME_PATH، FFMPEG_PATH.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const k = a.slice(2);
    if (k === 'force') { o.force = true; continue; }
    o[k] = argv[++i];
  }
  return o;
}
const A = parseArgs(process.argv.slice(2));
if (A.help || A.h) {
  console.log('انظر التعليق في رأس الملف لشرح المعاملات.');
  process.exit(0);
}

const htmlPath = resolve(A.html || 'templates/reel-vertical.html');
const out = resolve(A.out || 'reel.mp4');
const fps = parseInt(A.fps || '30', 10);
if (!existsSync(htmlPath)) { console.error('لا يوجد القالب: ' + htmlPath); process.exit(2); }
mkdirSync(dirname(out), { recursive: true });

async function loadPuppeteer() {
  const tries = [];
  const imp = async (p) => { const m = await import(pathToFileURL(p).href); return m.default ?? m; };
  if (process.env.PUPPETEER_MODULE) {
    const base = resolve(process.env.PUPPETEER_MODULE);
    for (const f of ['lib/esm/puppeteer/puppeteer.js', 'lib/esm/puppeteer/puppeteer-core.js']) {
      if (existsSync(resolve(base, f))) tries.push(() => imp(resolve(base, f)));
    }
  }
  tries.push(async () => (await import('puppeteer')).default);
  tries.push(async () => (await import('puppeteer-core')).default);
  let last;
  for (const t of tries) { try { const m = await t(); if (m && m.launch) return m; } catch (e) { last = e; } }
  console.error('لم أجد puppeteer. ثبّته بالأمر: npm i puppeteer   (أو: npm i puppeteer-core مع --chrome)');
  if (last) console.error('آخر خطأ: ' + last.message);
  process.exit(3);
}

function findChrome() {
  const c = [A.chrome, process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
  return c.find((p) => existsSync(p));
}

const puppeteer = await loadPuppeteer();
const launchOpts = { headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'] };
const chrome = findChrome();
if (chrome) launchOpts.executablePath = chrome;
let browser;
try { browser = await puppeteer.launch(launchOpts); }
catch (e) { console.error('تعذّر تشغيل Chrome: ' + e.message + '\nمرّر --chrome <المسار> أو CHROME_PATH.'); process.exit(4); }

const page = await browser.newPage();
const q = new URLSearchParams({ export: '1' });
if (A.duration) q.set('dur', A.duration);
if (A.theme) q.set('theme', A.theme);
const url = pathToFileURL(htmlPath).href + '?' + q.toString();
// الأبعاد: من القالب إن لم تُمرَّر
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__reel && window.__reel.ready === true, { timeout: 30000 });
const meta = await page.evaluate(() => window.__reel.meta);
const W = parseInt(A.width || meta.width, 10), H = parseInt(A.height || meta.height, 10);
const dur = parseInt(A.duration || meta.duration, 10);
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.evaluate(() => document.fonts.ready);

console.log(`القالب: ${htmlPath}\nالأبعاد: ${W}×${H} | المدة: ${dur}s | ${fps}fps | المشاهد: ${meta.scenes}`);
for (const w of meta.warnings) console.warn('تنبيه: ' + w);
if (meta.errors.length) {
  for (const e of meta.errors) console.error('خطأ محتوى: ' + e);
  if (!A.force) { console.error('أُوقف التصدير. صحّح البيانات (أو استعمل --force).'); await browser.close(); process.exit(5); }
}

const ff = A.ffmpeg || process.env.FFMPEG_PATH || 'ffmpeg';
const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-vcodec', 'mjpeg', '-i', '-'];
if (A.audio) args.push('-i', resolve(A.audio));
args.push('-map', '0:v');
if (A.audio) args.push('-map', '1:a', '-c:a', 'aac', '-b:a', '192k', '-af', `afade=t=out:st=${Math.max(0, dur - 1)}:d=1`, '-t', String(dur));
args.push('-vf', 'scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-r', String(fps), '-crf', '18', '-preset', 'medium', '-movflags', '+faststart');
if (!A.audio) args.push('-an');
args.push(out);

const proc = spawn(ff, args, { stdio: ['pipe', 'inherit', 'inherit'] });
let procErr = null;
proc.on('error', (e) => { procErr = e; });
const done = new Promise((res) => proc.on('close', (code) => res(code)));

const total = Math.round(dur * fps);
const t0 = Date.now();
for (let i = 0; i < total; i++) {
  if (procErr) break;
  const t = i / fps;
  await page.evaluate((tt) => window.__reel.seek(tt), t);
  const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
  if (!proc.stdin.write(buf)) await new Promise((r) => proc.stdin.once('drain', r));
  if (i % fps === 0) process.stdout.write(`\rإطار ${i + 1}/${total}`);
}
proc.stdin.end();
await browser.close();
const code = await done;
if (procErr) { console.error('\nلم أجد ffmpeg (' + ff + '). ثبّته أو مرّر --ffmpeg. ' + procErr.message); process.exit(6); }
if (code !== 0) { console.error('\nفشل ffmpeg بالرمز ' + code); process.exit(7); }
console.log(`\nتم: ${out} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
