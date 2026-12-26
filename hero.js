// Interactive hero: drag to turn, slide from plan to model, move the sun. Without WebGL the still picture stays.
try {
  const $ = i => document.getElementById(i), box = $('stage'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const canvas = document.createElement('canvas'), st = makeStage(canvas, 'villa', { shadow: innerWidth < 700 ? 1024 : 2048 }), { R, S, m, sun, cx, cz } = st, cam = new THREE.PerspectiveCamera(20, 1, 5, 260);
  const V = PLANS.villa.site, over = new THREE.Mesh(new THREE.PlaneGeometry(V[2], V[3]), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); over.rotation.x = -Math.PI / 2; over.position.set(cx, .06, cz); over.visible = false; S.add(over);
  const pic = new Image(); pic.onload = () => { const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(2048 * V[3] / V[2]); c.getContext('2d').drawImage(pic, 0, 0, c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; over.material.map = t; over.material.needsUpdate = true; ready = true; wake(); }; pic.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(planSVG('villa', { view: V, dims: 0, bg: '#fff' }));
  const tags = [['Alfresco', '6.2 × 3.4 m', 8.4, 1.2, -2.9], ['Main bedroom', '4.5 × 4.0 m', 1.6, 1.9, .3, 1], ['Garage', '4.5 × 6.0 m', 14.6, 1.9, 10.6], ['Living', '7.0 × 5.0 m', 6.2, 1, 4.6, 1]].map(([n, s, x, y, z, hide]) => { const e = document.createElement('div'); e.className = 'tag glass' + (hide ? ' x' : ''); e.innerHTML = `${n}<span>${s}</span>`; e.style.opacity = 0; return { e, p: new THREE.Vector3(x, y, z) }; });
  let ready = false, w = 1, h = 1, raf = 0, on = true, lift = calm ? 1 : 0, to = calm ? 1 : 0, az = .5, azTo = .5, el = 0, elTo = 0, hour = 10, hourTo = 10, dirty = true; const v = new THREE.Vector3(), ez = t => t * t * (3 - 2 * t);
  const size = () => { w = box.clientWidth; h = box.clientHeight; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(w, h, false); cam.aspect = w / h; wake(); };
  function draw() {
    raf = 0; const k = calm ? 1 : .09, near = (a, b, e = .0008) => Math.abs(a - b) < e ? b : a + (b - a) * k; const l0 = lift, h0 = hour; lift = near(lift, to); az = near(az, azTo); el = near(el, elTo); hour = near(hour, hourTo, .01);
    if (l0 !== lift || h0 !== hour || dirty) { placeSun(sun, hour, cx, cz); R.shadowMap.needsUpdate = true; dirty = false; }
    const t = ez(lift); m.up.scale.y = Math.max(.002, t); m.up.visible = lift > .015; over.visible = ready && lift < .75; over.material.opacity = 1 - ez(Math.min(1, lift / .75));
    const A = az * t, E = 1.5 + (.74 + el - 1.5) * t, hw = 9.6 * Math.abs(Math.cos(A)) + 9.2 * Math.abs(Math.sin(A)), hh = (9.6 * Math.abs(Math.sin(A)) + 9.2 * Math.abs(Math.cos(A))) * Math.sin(E) + 1.6 * t, wide = innerWidth > 1020, D = Math.max(hw / (cam.aspect * .1763), hh / (wide ? .12 : .158)) * 1.05;
    const ty = 0; if (wide) cam.setViewOffset(w, h, 0, h * .045, w, h); else cam.clearViewOffset(); cam.position.set(cx + Math.sin(A) * Math.cos(E) * D, Math.sin(E) * D + ty, cz + Math.cos(A) * Math.cos(E) * D); cam.lookAt(cx, ty, cz); cam.updateProjectionMatrix(); R.render(S, cam);
    for (const g of tags) { v.copy(g.p); v.y *= t; v.project(cam); g.e.style.opacity = lift > .8 ? 1 : 0; const x = Math.max(6, Math.min(w - g.e.offsetWidth - 6, (v.x + 1) / 2 * w - g.e.offsetWidth / 2)); g.e.style.transform = `translate(${x.toFixed(1)}px,${((1 - v.y) / 2 * h - g.e.offsetHeight - 6).toFixed(1)}px)`; }
    if (lift !== to || az !== azTo || el !== elTo || hour !== hourTo) wake();
  }
  function wake() { if (on && !raf) raf = requestAnimationFrame(draw); }
  $('still').remove(); box.append(canvas, ...tags.map(g => g.e)); $('dock').hidden = false;
  new ResizeObserver(size).observe(box); size(); new IntersectionObserver(e => { on = e[0].isIntersecting; wake(); }).observe(box);
  const L = $('lift'), O = $('hour'), clock = x => { const a = Math.floor(x), q = Math.round((x - a) * 60); return `${(a + 11) % 12 + 1}:${String(q).padStart(2, '0')} ${a < 12 ? 'am' : 'pm'}`; }, name = x => x < 8 ? '2D' : x > 92 ? '3D' : x + '%';
  const setLift = x => { to = x / 100; L.value = x; $('liftOut').textContent = name(x); wake(); };
  L.oninput = () => { clearTimeout(intro); setLift(+L.value); }; O.oninput = () => { hourTo = +O.value; $('hourOut').textContent = clock(hourTo); wake(); };
  let intro = 0; if (!calm) { setLift(0); intro = setTimeout(() => setLift(100), 1500); }
  let d = null; box.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); clearTimeout(intro); if (to < .5) setLift(100); });
  box.addEventListener('pointermove', e => { if (!d) return; azTo -= (e.clientX - d[0]) * .007; if (e.pointerType === 'mouse') elTo = Math.max(-.32, Math.min(.6, elTo + (e.clientY - d[1]) * .004)); d = [e.clientX, e.clientY]; wake(); });
  for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => d = null);
  if (!calm) { let y0 = scrollY; addEventListener('scroll', () => { azTo += (scrollY - y0) * .0006; y0 = scrollY; wake(); }, { passive: true }); }
  window.__hero = { set: (a, b) => { clearTimeout(intro); setLift(a); lift = to; if (b) hour = hourTo = b; dirty = true; cancelAnimationFrame(raf); raf = 0; draw(); }, ready: () => ready };
} catch (e) { console.warn('3D view unavailable, showing the still picture.', e); }
