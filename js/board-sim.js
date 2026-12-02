/* SurfX version D hero: a 3D surfboard that turns, leans and pitches through ride 7 as the motion sensor feels it.
   three.js (MIT) is self-hosted in js/three.module.min.js. The page passes the ride's attitude samples
   (opts.samples: arrays of yaw, roll, pitch and g over 24 s, one every 0.1 s) and gets a callback every frame. */
import * as THREE from './three.module.min.js';

export function startBoard(canvas, opts = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true }) || canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) return null;
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  // colours and lights can be themed per version (opts.palette)
  const C = Object.assign({ deck: '#f4f2ea', rail: '#d9dccf', fin: '#163c33', pad: '#1d2a26', puck: '#18201d', sun: opts.accent || '#f5c518', sea: opts.sea || '#38a9d6', grid: '#2e5a4f',
    sky: '#e9f4ef', ground: '#0f2b25', key: '#fff4dc', rim: '#9fe3d0', shadow: '#06140f', stringer: '#b9a888' }, opts.palette || {});

  scene.add(new THREE.HemisphereLight(C.sky, C.ground, 1.25));
  const key = new THREE.DirectionalLight(C.key, 2.2); key.position.set(3, 6, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(C.rim, opts.palette && opts.palette.rimIntensity || 1.2); rim.position.set(-5, 2, -4); scene.add(rim);

  // board: outline extruded with a bevel, then bent for rocker (nose kicks up more than the tail)
  const L = 2.4, W = 0.62;
  const sh = new THREE.Shape();
  sh.moveTo(-L / 2, 0.17);
  sh.bezierCurveTo(-L * 0.36, W * 0.5, L * 0.02, W * 0.5, L * 0.12, W * 0.48);
  sh.bezierCurveTo(L * 0.3, W * 0.44, L * 0.46, W * 0.2, L / 2, 0);
  sh.bezierCurveTo(L * 0.46, -W * 0.2, L * 0.3, -W * 0.44, L * 0.12, -W * 0.48);
  sh.bezierCurveTo(L * 0.02, -W * 0.5, -L * 0.36, -W * 0.5, -L / 2, -0.17);
  sh.lineTo(-L / 2, 0.17);
  const T = 0.07;
  const geo = new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.04, bevelSegments: 5, curveSegments: 48, steps: 1 });
  geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 0);
  const rocker = x => { const u = x / (L / 2); return u > 0 ? 0.16 * u * u * u : 0.05 * u * u; };
  const pa = geo.attributes.position;
  for (let i = 0; i < pa.count; i++) {
    const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
    const taper = 1 - 0.45 * Math.abs(x / (L / 2)) ** 2;       // thinner at nose and tail
    pa.setY(i, (y - T / 2) * taper + rocker(x));
    pa.setZ(i, z);
  }
  geo.computeVertexNormals();
  const board = new THREE.Group();
  const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C.deck, roughness: 0.42, metalness: 0.02 }));
  board.add(body);
  // stringer and tail pad
  const str = new THREE.Mesh(new THREE.BoxGeometry(L * 0.94, 0.004, 0.012), new THREE.MeshStandardMaterial({ color: C.stringer, roughness: 0.6 }));
  str.position.set(0.01, T / 2 + 0.05 + 0.002, 0); board.add(str);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.36), new THREE.MeshStandardMaterial({ color: C.pad, roughness: 0.9 }));
  pad.position.set(-L / 2 + 0.24, T / 2 + 0.055, 0); board.add(pad);
  for (let k = 0; k < 5; k++) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 0.34), new THREE.MeshStandardMaterial({ color: '#2b3a35', roughness: 0.9 })); g.position.set(-L / 2 + 0.12 + k * 0.06, T / 2 + 0.064, 0); board.add(g); }
  // SurfX Mount on the deck, ahead of the tail pad, with its sun ring
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.035, 40), new THREE.MeshStandardMaterial({ color: C.puck, roughness: 0.35, metalness: 0.2 }));
  puck.position.set(-L / 2 + 0.62, T / 2 + 0.07, 0); board.add(puck);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.009, 12, 48), new THREE.MeshStandardMaterial({ color: C.sun, emissive: C.sun, emissiveIntensity: 0.9 }));
  ring.rotation.x = Math.PI / 2; ring.position.copy(puck.position).add(new THREE.Vector3(0, 0.019, 0)); board.add(ring);
  // three fins under the tail
  const finShape = new THREE.Shape(); finShape.moveTo(0, 0); finShape.quadraticCurveTo(0.02, -0.12, -0.08, -0.15); finShape.quadraticCurveTo(-0.07, -0.05, -0.12, 0); finShape.lineTo(0, 0);
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.008, bevelEnabled: false });
  const finMat = new THREE.MeshStandardMaterial({ color: C.fin, roughness: 0.5 });
  [[-L / 2 + 0.14, 0], [-L / 2 + 0.26, 0.17], [-L / 2 + 0.26, -0.17]].forEach(([x, z]) => { const f = new THREE.Mesh(finGeo, finMat); f.position.set(x + 0.06, -0.02 + rocker(x), z); f.rotation.y = z ? -Math.sign(z) * 0.08 : 0; board.add(f); });

  // what the sensor feels: the acceleration vector, drawn from the unit
  const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), 0.9, new THREE.Color(C.sun).getHex(), 0.14, 0.08);
  arrow.line.material.linewidth = 2; scene.add(arrow);

  // water: concentric rings on a soft disc, rocking with the board's heave
  const water = new THREE.Group(); scene.add(water);
  for (let r = 0.6; r <= 3.6; r += 0.45) {
    const g = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 129 }, (_, i) => { const a = i / 128 * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r); }));
    water.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: C.grid, transparent: true, opacity: 0.85 - r * 0.18 })));
  }
  const cross = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-3.6, 0, 0), new THREE.Vector3(3.6, 0, 0), new THREE.Vector3(0, 0, -3.6), new THREE.Vector3(0, 0, 3.6)]);
  water.add(new THREE.LineSegments(cross, new THREE.LineBasicMaterial({ color: C.grid, transparent: true, opacity: 0.6 })));
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: C.shadow, transparent: true, opacity: 0.26, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.01; shadow.scale.set(1.12, 0.26, 1); shadow.renderOrder = -1; water.add(shadow);
  water.position.y = -0.24;
  scene.add(board);

  const S = opts.samples; // { yaw[], roll[], pitch[], g[] } every 0.1 s over the 24 s ride
  const at = (arr, tau) => { const f = Math.max(0, Math.min(arr.length - 1, tau * 10)), a = Math.floor(f), b = Math.min(arr.length - 1, a + 1); return arr[a] + (arr[b] - arr[a]) * (f - a); };
  // one loop: 3 s paddling, 0.8 s pop-up, the 24 s ride at 2.5x speed, 1.6 s glide out
  const PAD = 3, POP = 0.8, RIDE = 24 / 2.5, OUT = 1.6, LOOP = PAD + POP + RIDE + OUT;
  function state(t) {
    const u = t % LOOP;
    if (u < PAD) { const k = Math.sin(u * Math.PI * 2 / 1.1); return { phase: 'Paddling', tau: 0, yaw: 0, roll: 3 * k, pitch: 5 + 2.5 * k, heave: 0.03 * k, g: 1 + 0.12 * k, prog: u / LOOP }; }
    if (u < PAD + POP) { const k = (u - PAD) / POP, s = Math.sin(k * Math.PI); return { phase: 'Pop-up', tau: 0, yaw: 0, roll: 0, pitch: 5 * (1 - k) - 4 * s, heave: -0.06 * s, g: 1 + 0.9 * s, prog: u / LOOP }; }
    if (u < PAD + POP + RIDE) { const tau = (u - PAD - POP) * 2.5; return { phase: 'Riding', tau, yaw: at(S.yaw, tau), roll: at(S.roll, tau), pitch: at(S.pitch, tau), heave: 0.05, g: at(S.g, tau), prog: u / LOOP }; }
    const k = (u - PAD - POP - RIDE) / OUT; return { phase: 'Kick-out', tau: 24, yaw: at(S.yaw, 24) * (1 - k), roll: 0, pitch: 3 * k, heave: 0.05 * (1 - k), g: 1, prog: u / LOOP };
  }

  let W0 = 1, H0 = 1;
  function resize() { const r = canvas.parentElement.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); camera.aspect = W0 / H0; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement); resize();
  let px = 0, py = 0, tx = 0, ty = 0;
  const onPointer = e => { tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2; };
  window.addEventListener('pointermove', onPointer, { passive: true });

  const D2R = Math.PI / 180, e = new THREE.Euler(0, 0, 0, 'YXZ'), up = new THREE.Vector3(), q = new THREE.Quaternion();
  function frame(t) {
    const st = state(t);
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    const p = opts.getProgress ? opts.getProgress() : 0;
    const dist = (W0 / H0 < 0.9 ? 5.6 : 4.3) * (opts.zoom || 1);
    camera.position.set(Math.sin(0.8 + px * 0.25) * dist, 1.55 + py * 0.3 + p * 1.1, Math.cos(0.8 + px * 0.25) * dist);
    camera.lookAt(0, 0.12 - p * 0.2, 0);
    e.set(st.roll * D2R * 1.15, st.yaw * D2R, st.pitch * D2R); board.quaternion.setFromEuler(e);
    board.position.y = st.heave;
    // acceleration felt by the board: gravity plus the turn's sideways pull, drawn from the deck
    q.copy(board.quaternion); up.set(Math.sin(-st.roll * D2R) * 0.6, 1, 0).normalize().applyQuaternion(q);
    arrow.position.copy(puck.position).applyQuaternion(q).add(board.position);
    arrow.setDirection(up); arrow.setLength(0.55 + 0.35 * Math.min(2.4, st.g), 0.14, 0.08);
    water.rotation.y = st.yaw * D2R * 0.15;
    renderer.render(scene, camera);
    if (opts.onFrame) opts.onFrame(st);
  }
  let visible = true, raf = 0; const t0 = performance.now();
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }, { threshold: 0 }); io.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });
  function loop() { if (raf || !visible || document.hidden) return; const step = now => { raf = 0; frame((now - t0) / 1000); if (visible && !document.hidden) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
  if (opts.still) frame(PAD + POP + 6.4 / 2.5); else loop();
  return { stop() { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', onPointer); renderer.dispose(); } };
}
