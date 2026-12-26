// Builds a 3D cutaway model of a plan with three.js. Walls rise from the drawing as "lift" goes from 0 to 1.
const H = 1.75;
function tex(kind) {
  const c = document.createElement('canvas'), S = c.width = c.height = 512, g = c.getContext('2d');
  let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const base = { wood: '#e6c9a0', deck: '#cfa778', tile: '#e9eef0', carpet: '#efece4', concrete: '#dddcd6', pave: '#e7e5de', pool: '#5cc4dc', lawn: '#b9cf8e' }[kind];
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  if (kind === 'wood' || kind === 'deck') { const n = kind === 'wood' ? 12 : 14, h = S / n; for (let i = 0; i < n; i++) { let x = -R() * 200; while (x < S) { const w = kind === 'wood' ? 150 + R() * 160 : 900; g.fillStyle = `hsla(${28 + R() * 10},45%,${40 + R() * 40}%,.22)`; g.fillRect(x, i * h, w, h); g.fillStyle = 'rgba(90,55,20,.28)'; g.fillRect(x, i * h, 1.5, h); x += w; } g.fillRect(0, i * h, S, kind === 'deck' ? 4 : 1.5); } }
  if (kind === 'tile' || kind === 'pave') { const n = kind === 'tile' ? 6 : 4, h = S / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(90,110,120,${R() * .09})`; g.fillRect(i * h, j * h, h, h); } g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < n; i++) { g.fillRect(i * h, 0, 3, S); g.fillRect(0, i * h, S, 3); } }
  if (kind === 'carpet' || kind === 'concrete' || kind === 'lawn') for (let i = 0; i < 9000; i++) { g.fillStyle = R() > .5 ? 'rgba(255,255,255,.22)' : 'rgba(60,60,30,.07)'; g.fillRect(R() * S, R() * S, 3, 3); }
  if (kind === 'pool') { g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = R() * S, y = R() * S; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y + R() * 50 - 25, x + 80, y + R() * 20); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const M = (() => {
  const c = {}, mk = (k, col, o = {}) => () => c[k] ||= new THREE.MeshStandardMaterial({ color: col, roughness: .85, ...o });
  const m = { wall: mk('wall', '#ffffff'), cut: mk('cut', '#ffc60a', { emissive: '#ffb800', emissiveIntensity: .22 }), white: mk('white', '#fbfaf6'), soft: mk('soft', '#e9e5dc'), grey: mk('grey', '#b9b6ad'), dark: mk('dark', '#35332d', { roughness: .5 }), oak: mk('oak', '#d2a56c'), yel: mk('yel', '#ffc81f'), stone: mk('stone', '#f1efe9', { roughness: .3 }), leaf: mk('leaf', '#7d9c57'), leaf2: mk('leaf2', '#93b26a'), pot: mk('pot', '#f3efe6'), car: mk('car', '#f4f4f1', { roughness: .25, metalness: .1 }), rug: mk('rug', '#fbe7a4'), base: mk('base', '#ffffff'),
    glass: mk('glass', '#bfe3ec', { transparent: true, opacity: .34, roughness: .05, depthWrite: false }) };
  const fl = {}; m.floor = k => fl[k] ||= new THREE.MeshStandardMaterial({ map: tex(k), roughness: k === 'pool' ? .1 : .8 }); return m;
})();
const geo = {}; const cube = () => geo.c ||= new THREE.BoxGeometry(1, 1, 1);
function put(g, m, w, h, d, x, y, z, r = 0) { // rounded when r > 0; y is the underside
  let ge = cube();
  if (r) { const k = [w, h, d, r].map(n => n.toFixed(2)).join(); r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    ge = geo[k] ||= (() => { const s = new THREE.Shape(), a = w / 2 - r, b = d / 2 - r, q = Math.max(.001, r * .6); s.moveTo(-a, -b - q); s.lineTo(a, -b - q); s.quadraticCurveTo(a + q, -b - q, a + q, -b); s.lineTo(a + q, b); s.quadraticCurveTo(a + q, b + q, a, b + q); s.lineTo(-a, b + q); s.quadraticCurveTo(-a - q, b + q, -a - q, b); s.lineTo(-a - q, -b); s.quadraticCurveTo(-a - q, -b - q, -a, -b - q);
      const e = new THREE.ExtrudeGeometry(s, { depth: h - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r * .4, bevelSegments: 3, curveSegments: 3 }); e.rotateX(-Math.PI / 2); e.translate(0, r, 0); return e; })(); }
  const o = new THREE.Mesh(ge, m); if (r) o.position.set(x, y, z); else { o.scale.set(w, h, d); o.position.set(x, y + h / 2, z); } o.castShadow = m !== M.glass(); o.receiveShadow = true; g.add(o); return o;
}
const cyl = (g, m, r1, r2, h, x, y, z) => { const k = 'y' + r1 + r2 + h, o = new THREE.Mesh(geo[k] ||= new THREE.CylinderGeometry(r1, r2, h, 24), m); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const blob = (g, m, r, x, y, z) => { const o = new THREE.Mesh(geo.b ||= new THREE.IcosahedronGeometry(1, 2), m); o.scale.setScalar(r); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const seat = (g, x, z, back, m = M.white()) => { put(g, m, .42, .06, .42, x, .42, z, .03); put(g, m, .42, .4, .05, x, .46, z + back * .2, .02); for (const a of [-.17, .17]) for (const b of [-.17, .17]) put(g, M.oak(), .035, .42, .035, x + a, 0, z + b); };
const F = {
  bed(g, w, d) { put(g, M.oak(), w + .06, .22, d, 0, .06, 0, .03); put(g, M.white(), w - .02, .26, d - .06, 0, .26, .02, .1); put(g, M.oak(), w + .1, .95, .07, 0, 0, -d / 2, .03); for (const x of [-1, 1]) put(g, M.white(), w / 2 - .14, .17, .4, x * w / 4, .5, -d / 2 + .34, .08); put(g, M.soft(), w + .06, .12, d * .55, 0, .43, d * .2, .06); put(g, M.yel(), w + .08, .06, .46, 0, .52, d * .28, .03); },
  side(g, w, d) { put(g, M.oak(), w, .45, d, 0, 0, 0, .03); cyl(g, M.white(), .08, .11, .2, 0, .5, 0); }, rug(g, w, d) { put(g, M.rug(), w, .025, d, 0, .01, 0); },
  sofa(g, w, d, o) { const m = o ? M.grey() : M.soft(); put(g, m, w, .22, d, 0, .1, 0, .06); put(g, m, w, .68, .24, 0, .1, -d / 2 + .12, .1); for (const x of [-1, 1]) { put(g, m, .18, .48, d, x * (w / 2 - .09), .1, 0, .08); put(g, m, w / 2 - .2, .18, d - .28, x * (w / 4 - .09), .3, .1, .07); } put(g, M.yel(), .42, .38, .16, -w / 4, .46, -d / 2 + .34, .07); put(g, M.white(), .38, .34, .15, w / 4 + .1, .46, -d / 2 + .34, .07); },
  coffee(g, w, d) { put(g, M.oak(), w, .07, d, 0, .3, 0, .03); for (const x of [-1, 1]) put(g, M.dark(), .05, .3, d * .6, x * w * .35, 0, 0); cyl(g, M.yel(), .07, .05, .13, .12, .37, 0); },
  chair(g, w, d) { put(g, M.yel(), w, .3, d, 0, .12, .02, .1); put(g, M.yel(), w, .66, .2, 0, .12, -d / 2 + .1, .09); for (const x of [-1, 1]) put(g, M.yel(), .13, .46, d * .9, x * (w / 2 - .07), .12, .02, .06); },
  task(g) { cyl(g, M.dark(), .24, .24, .04, 0, .03, 0); cyl(g, M.dark(), .03, .03, .38, 0, .05, 0); put(g, M.white(), .46, .08, .46, 0, .43, 0, .04); put(g, M.white(), .42, .46, .06, 0, .55, -.22, .03); },
  tv(g, w, d) { put(g, M.oak(), w, .38, d, 0, .05, 0, .02); put(g, M.dark(), w * .8, .62, .05, 0, .5, -.04); },
  dining(g, w, d) { put(g, M.oak(), w, .06, d, 0, .7, 0, .03); for (const x of [-1, 1]) put(g, M.oak(), .08, .7, d * .7, x * w * .36, 0, 0); const n = Math.max(1, Math.round(w / .68)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; seat(g, x, -d / 2 - .1, -1); seat(g, x, d / 2 + .1, 1); } cyl(g, M.white(), .07, .1, .22, 0, .76, 0); blob(g, M.leaf(), .13, 0, 1.06, 0); },
  meeting(g, w, d) { put(g, M.oak(), w, .07, d, 0, .7, 0, .03); for (const x of [-1, 1]) put(g, M.dark(), .4, .7, .12, x * w * .28, 0, 0); const n = Math.max(1, Math.round(w / .68)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; seat(g, x, -d / 2 - .15, -1, M.yel()); seat(g, x, d / 2 + .15, 1, M.yel()); } },
  counter(g, w, d) { put(g, M.white(), w, .84, d, 0, 0, 0); put(g, M.stone(), w + .02, .05, d + .03, 0, .84, 0); put(g, M.dark(), .5, .01, d * .6, -w * .36 + .25, .89, 0); if (w > 2) put(g, M.dark(), .56, .015, .46, w * .26, .89, 0); put(g, M.oak(), w, .02, .02, 0, .7, d / 2); },
  island(g, w, d, o) { put(g, M.oak(), w - .08, .84, d - .08, 0, 0, 0); put(g, M.stone(), w, .07, d, 0, .84, 0); if (o) for (const k of [-.3, 0, .3]) { cyl(g, M.yel(), .17, .17, .06, k * w, .6, d / 2 + .25); cyl(g, M.dark(), .02, .02, .6, k * w, 0, d / 2 + .25); cyl(g, M.dark(), .14, .14, .02, k * w, 0, d / 2 + .25); } cyl(g, M.yel(), .15, .08, .09, w * .2, .91, 0); },
  fridge(g, w, d) { put(g, M.soft(), w, 1.6, d, 0, 0, 0, .03); put(g, M.dark(), .02, .5, .03, -w * .3, .8, d / 2); }, shower(g, w, d) { put(g, M.stone(), w, .05, d, 0, .02, 0); put(g, M.glass(), .03, 1.6, d, w / 2, 0, 0); },
  vanity(g, w, d) { put(g, M.oak(), w, .5, d, 0, .3, 0); put(g, M.stone(), w + .02, .05, d + .02, 0, .8, 0); cyl(g, M.white(), .19, .14, .11, 0, .85, 0); }, wc(g, w, d) { put(g, M.white(), w, .8, .17, 0, 0, -d / 2 + .09, .03); cyl(g, M.white(), .19, .13, .4, 0, 0, .06); },
  bath(g, w, d) { put(g, M.white(), w, .52, d, 0, 0, 0, .1); put(g, M.floor('pool'), w - .22, .01, d - .22, 0, .52, 0); }, robe(g, w, d) { put(g, M.white(), w, 1.6, d, 0, 0, 0); put(g, M.oak(), .02, 1.5, .02, 0, .05, d / 2); },
  desk(g, w, d) { put(g, M.oak(), w, .05, d, 0, .68, 0); for (const x of [-1, 1]) put(g, M.white(), .05, .68, d * .9, x * (w / 2 - .05), 0, 0); put(g, M.dark(), .5, .32, .03, 0, .8, -d * .25); put(g, M.dark(), .08, .1, .06, 0, .72, -d * .25); }, bench(g, w, d) { put(g, M.oak(), w, .07, d, 0, .4, 0, .02); for (const x of [-1, 1]) put(g, M.dark(), .05, .4, d * .8, x * w * .4, 0, 0); },
  plant(g, w) { cyl(g, M.pot(), w * .34, w * .24, .36, 0, 0, 0); blob(g, M.leaf(), w * .42, 0, .62, 0); blob(g, M.leaf2(), w * .32, w * .15, .9, .04); blob(g, M.leaf(), w * .22, -w * .14, 1.05, -.03); },
  tree(g, w) { cyl(g, M.oak(), .06, .09, .9, 0, 0, 0); blob(g, M.leaf(), w * .4, 0, 1.3, 0); blob(g, M.leaf2(), w * .3, w * .2, 1.6, w * .1); blob(g, M.leaf2(), w * .28, -w * .2, 1.55, -w * .08); blob(g, M.leaf(), w * .24, 0, 1.95, .05); }, bush(g, w, d) { blob(g, M.leaf(), w * .4, 0, .2, 0); blob(g, M.leaf2(), d * .32, w * .22, .22, .06); },
  lounger(g, w, d) { put(g, M.oak(), w, .08, d, 0, .22, 0, .02); put(g, M.white(), w - .06, .1, d - .5, 0, .3, .22, .04); const b = put(g, M.yel(), w - .06, .1, .6, 0, .36, -d / 2 + .3, .04); b.rotation.x = .5; },
  pod(g, w, d) { put(g, M.white(), w, .05, d, 0, .68, 0); for (const x of [-1, 1]) put(g, M.oak(), .06, .68, d * .92, x * (w / 2 - .05), 0, 0); put(g, M.yel(), w, .36, .04, 0, .73, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) { put(g, M.dark(), .52, .3, .03, x * w / 4, .84, z * .2); const s = new THREE.Group(); s.position.set(x * w / 4, 0, z * (d / 2 + .25)); if (z < 0) s.rotation.y = 0; else s.rotation.y = Math.PI; F.task(s); g.add(s); } },
  car(g, w, d) { put(g, M.car(), w, .52, d, 0, .28, 0, .2); put(g, M.dark(), w - .22, .48, d * .52, 0, .74, .2, .2); put(g, M.car(), w - .3, .06, d * .4, 0, 1.17, .2, .03); for (const x of [-1, 1]) for (const z of [-1, 1]) { const o = cyl(g, M.dark(), .33, .33, .2, x * (w / 2 - .08), .17, z * d * .31); o.rotation.z = Math.PI / 2; } }
};
// Joins every mesh that shares a material, so a whole house draws in about 30 calls.
function merge(src, root) {
  const by = new Map(), out = new THREE.Group(); src.updateMatrixWorld(true);
  src.traverse(o => { if (o.isMesh) { const k = o.material.uuid + o.castShadow; (by.get(k) || by.set(k, []).get(k)).push(o); } });
  for (const list of by.values()) {
    const P = [], N = [], U = [], v = new THREE.Vector3(), nm = new THREE.Matrix3();
    for (const o of list) { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, a = g.attributes; nm.getNormalMatrix(o.matrixWorld);
      for (let i = 0; i < a.position.count; i++) { v.fromBufferAttribute(a.position, i).applyMatrix4(o.matrixWorld); P.push(v.x, v.y, v.z); v.fromBufferAttribute(a.normal, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); U.push(a.uv.getX(i), a.uv.getY(i)); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    const m = new THREE.Mesh(g, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true; out.add(m);
  }
  root.remove(src); root.add(out); return out;
}
function buildModel(key) {
  const p = PLANS[key], root = new THREE.Group(), up = new THREE.Group(), flat = new THREE.Group(); root.add(flat, up);
  const floor = (x, y, w, h, k, top) => { const ge = new THREE.BoxGeometry(w, .06, h), uv = ge.attributes.uv, u = k === 'tile' ? 1.8 : k === 'deck' ? 2 : k === 'pave' ? 2 : 2.2; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / u, uv.getY(i) * h / u); const o = new THREE.Mesh(ge, M.floor(k)); o.position.set(x + w / 2, top - .03, y + h / 2); o.receiveShadow = true; flat.add(o); };
  for (const r of p.rooms) floor(r[1], r[2], r[3], r[4], r[5], 0);
  for (const r of p.outside) { floor(r[1], r[2], r[3], r[4], r[5], r[5] === 'pool' ? -.04 : -.02); if (r[5] === 'pool') for (const [a, b, c, d] of [[r[1] - .15, r[2] - .15, r[3] + .3, .3], [r[1] - .15, r[2] + r[4] - .15, r[3] + .3, .3], [r[1] - .15, r[2] - .15, .3, r[4] + .3], [r[1] + r[3] - .15, r[2] - .15, .3, r[4] + .3]]) put(flat, M.stone(), c, .08, d, a + c / 2, -.07, b + d / 2); }
  if (p.site) { const [x, y, w, h] = p.site; floor(x, y, w, h, 'lawn', -.07); put(flat, M.cut(), w + .5, .3, h + .5, x + w / 2, -.4, y + h / 2, .1); } else { const y0 = Math.min(0, ...p.outside.map(r => r[2])), y1 = Math.max(p.d, ...p.outside.map(r => r[2] + r[4])); put(flat, M.cut(), p.w + .9, .2, y1 - y0 + .9, p.w / 2, -.34, (y0 + y1) / 2, .08); put(flat, M.stone(), p.w + .6, .07, y1 - y0 + .6, p.w / 2, -.15, (y0 + y1) / 2); }
  for (const W of p.walls) {
    const q = wallParts(W), t = isOuter(p, W) ? .24 : .12, g = new THREE.Group(); g.position.set(W[0], 0, W[1]); g.rotation.y = -q.a; up.add(g);
    const wall = (a, b, y, h) => { put(g, M.wall(), b - a, h, t, (a + b) / 2, y, 0); if (y + h >= H - .01) { const c = put(g, M.cut(), b - a, .035, t + .004, (a + b) / 2, y + h, 0); c.castShadow = false; } };
    for (const [a, b] of q.solid) wall(a === 0 ? -t / 2 + .001 : a, b === q.L ? b + t / 2 - .001 : b, 0, H);
    for (const [a, l, k, flip] of q.ops) {
      if (k === 'w') { wall(a, a + l, 0, .75); put(g, M.glass(), l, H - .8, .03, a + l / 2, .75, 0); put(g, M.white(), l, .05, t + .06, a + l / 2, .75, 0); }
      if (k === 's' || k === 'x') { const n = Math.max(2, Math.round(l / 1.1)); put(g, M.glass(), l, H - .06, .03, a + l / 2, 0, 0); for (let i = 0; i <= n; i++) put(g, M.dark(), .045, H, .06, a + l * i / n, 0, 0); }
      if (k === 'w' || k === 's' || k === 'x') { const c = put(g, M.dark(), l, .045, .07, a + l / 2, H - .03, 0); c.castShadow = false; }
      if (k === 'd') { const h = new THREE.Group(); h.position.set(a, 0, 0); h.rotation.y = (flip ? 1 : -1) * 1.25; put(h, M.oak(), l, H - .08, .045, l / 2, 0, 0); g.add(h); }
      if (k === 'g') { put(g, M.soft(), l, .4, .06, a + l / 2, H - .42, 0); }
    }
  }
  for (const [t, x, y, w, d, r = 0, o] of p.furn) { const g = new THREE.Group(); g.position.set(x, 0, y); g.rotation.y = -r * Math.PI / 180; F[t](g, w, d, o); up.add(g); }
  return { root, up: merge(up, root), flat: merge(flat, root), p };
}
// Sun for an Australian site: rises east, passes through north (-z), sets west. h is the hour, 6 to 18.
function placeSun(sun, h, cx, cz) {
  const a = (h - 6) / 12 * Math.PI, el = .22 + Math.sin(a) * .82; sun.position.set(cx + Math.cos(a) * 26, Math.tan(Math.min(el, 1.05)) * 24, cz - 7 - Math.sin(a) * 14); sun.target.position.set(cx, 0, cz);
  const w = 1 - Math.sin(a); sun.color.setHSL(.115 - w * .035, .95, .93 - w * .28); sun.intensity = 2.5 - w * .5;
}
function makeStage(canvas, key, opt = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opt.keep }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const S = new THREE.Scene(), m = buildModel(key), { p } = m; S.add(m.root);
  const v = p.site || [-.5, Math.min(0, ...p.outside.map(r => r[2])), p.w + 1, p.d + 2], cx = p.w / 2, cz = v[1] + v[3] / 2, sun = new THREE.DirectionalLight('#fff', 2.4), rad = Math.hypot(p.w, v[3]) * .62 + 1;
  S.add(new THREE.HemisphereLight('#ffffff', '#fff3d6', 1.8), sun, sun.target); sun.castShadow = true; const s = sun.shadow; s.mapSize.set(opt.shadow || 2048, opt.shadow || 2048); s.bias = -.0006; s.normalBias = .03; s.radius = 4; Object.assign(s.camera, { left: -rad, right: rad, top: rad, bottom: -rad, near: 1, far: 90 }); s.camera.updateProjectionMatrix();
  placeSun(sun, opt.hour || 10, cx, cz);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: .13 })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -.42; gnd.receiveShadow = true; S.add(gnd);
  return { R, S, m, sun, cx, cz, v, rad };
}
