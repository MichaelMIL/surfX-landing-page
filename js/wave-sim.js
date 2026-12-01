/* SurfX version C hero: a live wave drawn in lines, with a board carving the face and leaving a GPS trail.
   three.js (MIT) is self-hosted in js/three.module.min.js. The height function exists twice, in GLSL for the
   water and in JS for the board, and the two must stay identical. */
import * as THREE from './three.module.min.js';

const GLSL_H = `
uniform float uT;
float hgt(vec2 p){
  float s = p.y;
  float w = s > 0.0 ? 2.4 : 7.5;
  float peel = 0.72 + 0.28 * smoothstep(-34.0, 30.0, p.x);
  float crest = 4.4 * peel * exp(-(s * s) / (w * w));
  float lip = 0.9 * peel * exp(-((s - 0.9) * (s - 0.9)) / 0.5) * smoothstep(-10.0, 25.0, p.x);
  float swell = 0.55 * sin(p.y * 0.32 - uT * 0.9) * (1.0 - exp(-(s * s) / 70.0));
  float chop = 0.10 * sin(p.x * 0.9 + p.y * 0.7 + uT * 1.7) + 0.07 * sin(p.x * 1.7 - p.y * 1.1 + uT * 2.3);
  return crest + lip + swell + chop;
}`;
function hgt(x, z, t) {
  const s = z, w = s > 0 ? 2.4 : 7.5;
  const sm = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
  const peel = 0.72 + 0.28 * sm(-34, 30, x);
  const crest = 4.4 * peel * Math.exp(-(s * s) / (w * w));
  const lip = 0.9 * peel * Math.exp(-((s - 0.9) ** 2) / 0.5) * sm(-10, 25, x);
  const swell = 0.55 * Math.sin(z * 0.32 - t * 0.9) * (1 - Math.exp(-(s * s) / 70));
  const chop = 0.10 * Math.sin(x * 0.9 + z * 0.7 + t * 1.7) + 0.07 * Math.sin(x * 1.7 - z * 1.1 + t * 2.3);
  return crest + lip + swell + chop;
}

THREE.ColorManagement.enabled = false;   // colours are written as given (sRGB in, sRGB out), shaders included

export function startWave(canvas, opts = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true }) || canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) return null;
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  renderer.setPixelRatio(Math.min(small ? 2 : 1.5, window.devicePixelRatio || 1));
  const BG = new THREE.Color(opts.bg || '#0a0f45');
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(BG, 40, 110);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);

  const uni = { uT: { value: 0 }, uFogColor: { value: BG }, uFogNear: { value: 34 }, uFogFar: { value: 96 },
    uLow: { value: new THREE.Color(opts.low || '#4253ff') }, uHigh: { value: new THREE.Color(opts.high || '#7ef0dc') }, uDeep: { value: new THREE.Color(opts.deep || '#0d145c') } };
  const vtx = `${GLSL_H}
    varying float vH; varying float vD;
    uniform float uLift;
    void main(){
      vec3 p = position; float h = hgt(p.xz); p.y = h + uLift; vH = h;
      vec4 mv = modelViewMatrix * vec4(p, 1.0); vD = -mv.z;
      gl_Position = projectionMatrix * mv;
    }`;
  const fogMix = `float f = smoothstep(uFogNear, uFogFar, vD);`;
  // the water surface hides lines behind the crest
  const SX = 80, SZ = 44, segX = small ? 120 : 200, segZ = small ? 80 : 130;
  const surfGeo = new THREE.PlaneGeometry(SX, SZ, segX, segZ); surfGeo.rotateX(-Math.PI / 2);
  const surf = new THREE.Mesh(surfGeo, new THREE.ShaderMaterial({ uniforms: { ...uni, uLift: { value: 0 } }, vertexShader: vtx,
    fragmentShader: `uniform vec3 uDeep, uLow, uFogColor; uniform float uFogNear, uFogFar; varying float vH; varying float vD;
      void main(){ ${fogMix} vec3 c = mix(uDeep, uLow * 0.55, clamp(vH / 5.0, 0.0, 1.0)); gl_FragColor = vec4(mix(c, uFogColor, f), 1.0); }`,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  scene.add(surf);
  // profile lines across the wave, one every half unit along the crest
  const nLines = small ? 110 : 170, nPts = small ? 90 : 140, pos = [];
  for (let i = 0; i < nLines; i++) {
    const x = -SX / 2 + (i + .5) * SX / nLines;
    for (let j = 0; j < nPts - 1; j++) {
      const z0 = -SZ / 2 + j * SZ / (nPts - 1), z1 = -SZ / 2 + (j + 1) * SZ / (nPts - 1);
      pos.push(x, 0, z0, x, 0, z1);
    }
  }
  const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.ShaderMaterial({ uniforms: { ...uni, uLift: { value: 0.02 } }, vertexShader: vtx, transparent: true,
    fragmentShader: `uniform vec3 uLow, uHigh, uFogColor; uniform float uFogNear, uFogFar; varying float vH; varying float vD;
      void main(){ ${fogMix} float k = clamp(vH / 4.6, 0.0, 1.0); vec3 c = mix(uLow, uHigh, pow(k, 1.6)); float a = mix(0.5, 1.0, k); gl_FragColor = vec4(mix(c, uFogColor, f), a * (1.0 - f * 0.85)); }` }));
  scene.add(lines);

  // whitewater: points that rise off the lip and fall back, only where the wave is breaking
  const NP = small ? 260 : 520, fp = new Float32Array(NP * 3), seed = new Float32Array(NP * 2);
  for (let i = 0; i < NP; i++) { fp[i * 3] = -6 + Math.random() * 46 - 12; fp[i * 3 + 2] = 0.4 + Math.random() * 1.4; seed[i * 2] = Math.random() * 6.28; seed[i * 2 + 1] = 0.5 + Math.random(); }
  const foamGeo = new THREE.BufferGeometry(); foamGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3)); foamGeo.setAttribute('sd', new THREE.BufferAttribute(seed, 2));
  const foam = new THREE.Points(foamGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...uni, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `${GLSL_H} attribute vec2 sd; uniform float uPx; varying float vA;
      void main(){ vec3 p = position; float ph = fract(uT * 0.35 * sd.y + sd.x / 6.28);
        float brk = smoothstep(-8.0, 22.0, p.x); p.y = hgt(p.xz) + 0.25 + ph * 1.6 * brk; p.z += ph * 1.2;
        vA = (1.0 - ph) * brk; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = (2.0 + 3.0 * (1.0 - ph)) * uPx * (14.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; if (dot(c, c) > 0.25) discard; gl_FragColor = vec4(0.88, 0.96, 1.0, vA * 0.75); }` }));
  foam.frustumCulled = false; scene.add(foam);

  // the board: a flat surfboard outline with the SurfX unit on the deck
  const bs = new THREE.Shape(), BL = 2.1, BW = 0.6;
  bs.moveTo(-BL / 2, 0);
  bs.bezierCurveTo(-BL / 2, BW * 0.42, -BL * 0.15, BW / 2, BL * 0.1, BW / 2);
  bs.bezierCurveTo(BL * 0.32, BW / 2, BL * 0.47, BW * 0.2, BL / 2, 0);
  bs.bezierCurveTo(BL * 0.47, -BW * 0.2, BL * 0.32, -BW / 2, BL * 0.1, -BW / 2);
  bs.bezierCurveTo(-BL * 0.15, -BW / 2, -BL / 2, -BW * 0.42, -BL / 2, 0);
  const boardGeo = new THREE.ExtrudeGeometry(bs, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 24 });
  boardGeo.rotateX(-Math.PI / 2); boardGeo.translate(0, 0.02, 0.04);
  const board = new THREE.Group();
  const onTop = (m, o) => { m.material.depthTest = false; m.material.transparent = true; m.renderOrder = o; return m; };   // the board and trail always sit on the visible face
  board.add(onTop(new THREE.Mesh(boardGeo, new THREE.MeshBasicMaterial({ color: 0xf2f4ff })), 10));
  const unit = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(opts.accent || '#ff6a55') }));
  unit.position.set(-0.45, 0.14, 0); board.add(onTop(unit, 12));
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(BL * 0.86, 0.01, 0.02), new THREE.MeshBasicMaterial({ color: 0xc9cdff }));
  stripe.position.set(0.02, 0.135, 0); board.add(onTop(stripe, 11));
  board.matrixAutoUpdate = false; scene.add(board);

  // the GPS trail: a ribbon that fades out behind the board
  const TN = 150, trail = [];
  const trGeo = new THREE.BufferGeometry();
  const trPos = new Float32Array(TN * 2 * 3), trA = new Float32Array(TN * 2), idx = [];
  for (let i = 0; i < TN - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  trGeo.setIndex(idx); trGeo.setAttribute('position', new THREE.BufferAttribute(trPos, 3)); trGeo.setAttribute('a', new THREE.BufferAttribute(trA, 1));
  const trMesh = new THREE.Mesh(trGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
    uniforms: { uC: { value: new THREE.Color(opts.accent || '#ff6a55') } },
    vertexShader: `attribute float a; varying float vA; void main(){ vA = a; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ gl_FragColor = vec4(uC, vA); }` }));
  trMesh.frustumCulled = false; trMesh.renderOrder = 9; scene.add(trMesh);

  const PERIOD = 9.5;
  const path = (u, t) => { // along the face, right to left, with five bottom and top turns
    const x = 15 - 32 * u;
    const z = 2.5 + 1.55 * Math.sin(Math.PI * 2 * 2.5 * u + 0.6);
    return [x, z];
  };
  const tmp = { f: new THREE.Vector3(), n: new THREE.Vector3(), r: new THREE.Vector3(), m: new THREE.Matrix4(), q: new THREE.Quaternion() };
  function placeBoard(u, t) {
    const [x, z] = path(u, t), [x2, z2] = path(Math.min(1, u + 0.004), t), [x0, z0] = path(Math.max(0, u - 0.004), t);
    const y = hgt(x, z, t);
    const e = 0.05, n = tmp.n.set(-(hgt(x + e, z, t) - hgt(x - e, z, t)) / (2 * e), 1, -(hgt(x, z + e, t) - hgt(x, z - e, t)) / (2 * e)).normalize();
    const f = tmp.f.set(x2 - x0, hgt(x2, z2, t) - hgt(x0, z0, t), z2 - z0).normalize();
    f.addScaledVector(n, -f.dot(n)).normalize();
    const r = tmp.r.crossVectors(f, n).normalize();
    tmp.m.makeBasis(f, n, r);
    // lean into the turn: bank around the direction of travel by how fast the heading changes
    const h1 = Math.atan2(z2 - z, x2 - x), h0 = Math.atan2(z - z0, x - x0);
    let dh = h1 - h0; if (dh > Math.PI) dh -= Math.PI * 2; if (dh < -Math.PI) dh += Math.PI * 2;
    const bank = Math.max(-0.6, Math.min(0.6, dh * 6));
    tmp.q.setFromAxisAngle(f, bank); const mb = new THREE.Matrix4().makeRotationFromQuaternion(tmp.q);
    board.matrix.copy(mb.multiply(tmp.m)); board.matrix.setPosition(x + n.x * 0.05, y + n.y * 0.05, z + n.z * 0.05);
    board.matrixWorldNeedsUpdate = true;
    return { x, y, z, r: r.clone(), n: n.clone() };
  }
  function pushTrail(p) {
    trail.unshift(p); if (trail.length > TN) trail.pop();
    for (let i = 0; i < TN; i++) {
      const q = trail[Math.min(i, trail.length - 1)], w = 0.07 * (1 - i / TN) + 0.02, k = i * 6;
      if (!q) continue;
      const lift = 0.06;
      trPos[k] = q.x + q.r.x * w + q.n.x * lift; trPos[k + 1] = q.y + q.r.y * w + q.n.y * lift; trPos[k + 2] = q.z + q.r.z * w + q.n.z * lift;
      trPos[k + 3] = q.x - q.r.x * w + q.n.x * lift; trPos[k + 4] = q.y - q.r.y * w + q.n.y * lift; trPos[k + 5] = q.z - q.r.z * w + q.n.z * lift;
      const a = i < trail.length ? Math.pow(1 - i / TN, 1.4) : 0; trA[i * 2] = a; trA[i * 2 + 1] = a;
    }
    trGeo.attributes.position.needsUpdate = true; trGeo.attributes.a.needsUpdate = true;
  }

  let W = 0, H = 0;
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement); resize();

  let px = 0, pxT = 0;
  const onPointer = e => { pxT = (e.clientX / window.innerWidth - 0.5) * 2; };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let visible = true, raf = 0, t0 = performance.now(), lastU = -1;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }, { threshold: 0 });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });

  function frame(now) {
    const t = (now - t0) / 1000;
    uni.uT.value = t; surf.material.uniforms.uT.value = t; lines.material.uniforms.uT.value = t; foam.material.uniforms.uT.value = t;
    const p = opts.getProgress ? opts.getProgress() : 0;
    px += (pxT - px) * 0.04;
    const wide = W / H > 1.2;
    camera.position.set((wide ? 12.5 : 8) + px * 1.4, 5.6 + p * 3.2, (wide ? 16.5 : 21) - p * 3.5);
    camera.lookAt(wide ? -4.5 : 0, 2.6 + p * 0.5, 0.8);
    const u = ((t % PERIOD) / PERIOD);
    if (u < lastU) trail.length = 0;
    lastU = u;
    const b = placeBoard(u, t); pushTrail(b);
    renderer.render(scene, camera);
  }
  function loop() {
    if (raf || !visible || document.hidden) return;
    const step = now => { raf = 0; frame(now); if (visible && !document.hidden && !opts.still) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  if (opts.still) {
    // reduced motion: one settled frame with a trail already drawn
    const tFix = 3.1; for (let i = 0; i < 120; i++) { const u = 0.08 + i * 0.0035; pushTrail(placeBoard(u, tFix)); }
    uni.uT.value = tFix; surf.material.uniforms.uT.value = tFix; lines.material.uniforms.uT.value = tFix; foam.material.uniforms.uT.value = tFix;
    const wide = W / H > 1.2; camera.position.set(wide ? 12.5 : 8, 5.6, wide ? 16.5 : 21); camera.lookAt(wide ? -4.5 : 0, 2.6, 0.8); renderer.render(scene, camera);
  } else loop();
  return { stop() { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', onPointer); renderer.dispose(); } };
}
