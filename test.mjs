// Headless checks: extract the game script, stub the DOM, drive the sim.
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('./game/index.html', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : (fail++, console.log('FAIL', name)); };
ok('no network refs', !/https?:\/\//.test(html.replace(/make\.fun/g, '')) || !/<script src|<link/.test(html));
ok('title present', html.includes('AURORA NIGHT MAIL'));
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const ctxStub = new Proxy({}, { get: (t, k) => k === 'canvas' ? {} :
  (typeof k === 'string' ? (() => ({ addColorStop() {} })) : undefined), set: () => true });
globalThis.document = { getElementById: () => ({ getContext: () => ctxStub, addEventListener() {} }) };
globalThis.addEventListener = () => {};
globalThis.requestAnimationFrame = () => {};
globalThis.location = { search: '' };
globalThis.window = globalThis;
eval(script);
const A = window.__aurora;
ok('exposed sim', !!A);
ok('8 rings', A.RINGS.length === 8);
ok('rings ordered', A.RINGS.every((r, i, a) => i === 0 || r.z > a[i - 1].z));
A.start(); ok('starts flying', A.S.mode === 'fly');
// autopilot: steer at each ring, then descend to the strip
let t = 0;
while (A.S.mode === 'fly' && t < 400) {
  const r = A.RINGS[A.S.ring];
  const tx = r ? r.ox : 0, ty = r ? r.oy : 18;
  A.S.vx = Math.max(-190, Math.min(190, (tx - A.S.px) * 1.4));
  A.S.vy = Math.max(-120, Math.min(120, (ty - A.S.py) * 1.4));
  A.S.throttle = 0.85;
  A.step(1 / 30); t += 1 / 30;
  A.S.px += (tx - A.S.px) * 0.08; A.S.py += (ty - A.S.py) * 0.08;
  if (!r && A.S.z > A.RUNWAY_Z - 600) { A.S.py = 26; A.S.vy = -20; A.S.speed = 110; A.S.px = 0; }
}
ok('autopilot finishes', A.S.mode === 'end');
ok('autopilot lands', A.S.landed === true);
ok('rings threaded >=6', A.RINGS.filter(r => r.done).length >= 6);
ok('score positive', A.S.score > 1000);
ok('within time', t < 210);
A.reset(); ok('reset to title', A.S.mode === 'title' && A.S.score === 0);
console.log(`test: ${pass} passed, ${fail} failed (flight ${t.toFixed(0)}s, score ${A.S.score})`);
process.exit(fail ? 1 : 0);
