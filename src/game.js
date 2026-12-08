/* Fishing Game: art slice
   Everything visual is generated in code. Edit the CONFIG block to change colors and fish.
   Build with:  node build.mjs   (writes index.html) */
(function () {
'use strict';
const T = THREE;

/* ============================== CONFIG ============================== */
const SLOTS = ['morning', 'afternoon', 'night'];

// One palette per time of day. Colors are hex strings.
const ENV = {
  morning: {
    skyTop: '#F4A7A3', skyHorizon: '#FFE3BE', fog: '#FFD9BE', water: '#4DAAB4', hill: '#E58F86',
    hemiSky: '#C9C4F2', hemiGround: '#5A86A8', hemiI: 0.66, dir: '#FFC88C', dirI: 0.8,
    sun: '#FFE9A8', cloud: '#FFF1E6', outline: '#7A4A5E', sunSize: 9, glow: 0.9,
    fogNear: 30, fogFar: 175, stars: 0, lantern: 0, fireflies: 0,
    sunPos: [-52, 17, -200], dirPos: [-9, 5, 7],
  },
  afternoon: {
    skyTop: '#4FB0E8', skyHorizon: '#D3F1F7', fog: '#CDEFF5', water: '#2A93AE', hill: '#6FBF9A',
    hemiSky: '#C4E2FF', hemiGround: '#4C82AC', hemiI: 0.54, dir: '#FFF3D6', dirI: 0.7,
    sun: '#FFF3B0', cloud: '#FFFFFF', outline: '#1D4A6E', sunSize: 8, glow: 0.7,
    fogNear: 35, fogFar: 190, stars: 0, lantern: 0, fireflies: 0,
    sunPos: [38, 40, -200], dirPos: [6, 12, 6],
  },
  night: {
    skyTop: '#0C1034', skyHorizon: '#3B3F8F', fog: '#262B6E', water: '#243B86', hill: '#2B2F6E',
    hemiSky: '#6F7DE0', hemiGround: '#1B1F4B', hemiI: 0.52, dir: '#9DB2FF', dirI: 0.45,
    sun: '#F4F1D0', cloud: '#4A4F9A', outline: '#0A0B2A', sunSize: 7, glow: 1.0,
    fogNear: 25, fogFar: 140, stars: 1, lantern: 1, fireflies: 1,
    sunPos: [52, 38, -200], dirPos: [5, 10, 7],
  },
};
const ENV_COLOR_KEYS = ['skyTop', 'skyHorizon', 'fog', 'water', 'hill', 'hemiSky', 'hemiGround', 'dir', 'sun', 'cloud', 'outline'];
const ENV_NUM_KEYS = ['hemiI', 'dirI', 'sunSize', 'glow', 'fogNear', 'fogFar', 'stars', 'lantern', 'fireflies'];

// Fish. 8 per time of day: 4 common, 2 uncommon, 1 rare, 1 legendary.
// len/h/w are body size in world units. pattern: plain | stripes | spots | bands | patches | gradient | streak
const FISH = [
  // ---- morning ----
  { id: 'pink_minnow', name: 'Pink Minnow', slot: 'morning', rarity: 'common', len: 1.0, h: 0.34, back: '#F2A0A8', belly: '#FFE3E3', accent: '#E27A86', pattern: 'plain' },
  { id: 'dawn_perch', name: 'Dawn Perch', slot: 'morning', rarity: 'common', len: 1.3, h: 0.52, back: '#8FB45E', belly: '#F4E8A8', accent: '#4F6B35', pattern: 'stripes', fin: '#F28C4E' },
  { id: 'sun_bluegill', name: 'Sun Bluegill', slot: 'morning', rarity: 'common', len: 1.2, h: 0.7, back: '#5B8CC0', belly: '#FFB45A', accent: '#2F4F80', pattern: 'gradient' },
  { id: 'mist_carp', name: 'Mist Carp', slot: 'morning', rarity: 'common', len: 1.8, h: 0.62, back: '#C4B190', belly: '#F1E6CF', accent: '#8A7A60', pattern: 'patches' },
  { id: 'speckled_trout', name: 'Speckled Trout', slot: 'morning', rarity: 'uncommon', len: 1.7, h: 0.5, back: '#8FB7A0', belly: '#F7D9B5', accent: '#D6554A', pattern: 'spots' },
  { id: 'rose_salmon', name: 'Rose Salmon', slot: 'morning', rarity: 'uncommon', len: 2.0, h: 0.62, back: '#E87D6F', belly: '#FFD8C8', accent: '#C85A52', pattern: 'gradient', snout: 0.25 },
  { id: 'golden_koi', name: 'Golden Koi', slot: 'morning', rarity: 'rare', len: 2.0, h: 0.68, back: '#FFC93C', belly: '#FFF2C4', accent: '#FF7A3D', pattern: 'patches', glow: 0.25, fin: '#FFE08A', tailLen: 0.9 },
  { id: 'phoenix_carp', name: 'Phoenix Carp', slot: 'morning', rarity: 'legendary', len: 2.6, h: 0.85, back: '#FF6F61', belly: '#FFD479', accent: '#FFB300', pattern: 'bands', glow: 0.45, fin: '#FFB300', tailLen: 1.3, tailH: 1.5, dorsal: 1.5 },
  // ---- afternoon ----
  { id: 'silver_sardine', name: 'Silver Sardine', slot: 'afternoon', rarity: 'common', len: 1.1, h: 0.3, back: '#6FA8C9', belly: '#F1F6FA', accent: '#9FC7E0', pattern: 'plain', fork: true },
  { id: 'yellow_tang', name: 'Yellow Tang', slot: 'afternoon', rarity: 'common', len: 1.2, h: 0.9, w: 0.3, back: '#FFD84D', belly: '#FFE98A', accent: '#F2B705', pattern: 'plain', dorsal: 1.2 },
  { id: 'orange_clown', name: 'Orange Clown', slot: 'afternoon', rarity: 'common', len: 1.0, h: 0.52, back: '#FF8A2B', belly: '#FFB26B', accent: '#FFFFFF', pattern: 'bands', fin: '#FF8A2B' },
  { id: 'striped_bass', name: 'Striped Bass', slot: 'afternoon', rarity: 'common', len: 1.9, h: 0.56, back: '#6B93AD', belly: '#E8EEF2', accent: '#2F4A5E', pattern: 'stripes', fork: true },
  { id: 'puffer', name: 'Puffer', slot: 'afternoon', rarity: 'uncommon', len: 1.25, h: 1.15, w: 1.1, taper: 0.7, back: '#E8C26A', belly: '#FFF3D0', accent: '#B88A2E', pattern: 'spots', tailLen: 0.45, tailH: 0.5, dorsal: 0.4 },
  { id: 'spear_marlin', name: 'Spear Marlin', slot: 'afternoon', rarity: 'uncommon', len: 2.6, h: 0.6, back: '#2D6FB5', belly: '#E6F2FA', accent: '#1B4A80', pattern: 'gradient', fork: true, snout: 0.9, dorsal: 2.2, tailH: 1.5 },
  { id: 'parrot_fish', name: 'Parrot Fish', slot: 'afternoon', rarity: 'rare', len: 1.9, h: 0.85, back: '#3FD0B6', belly: '#FF9FC6', accent: '#FFD84D', pattern: 'patches', glow: 0.25, metal: 0.3, fin: '#FF9FC6' },
  { id: 'solar_tuna', name: 'Solar Tuna', slot: 'afternoon', rarity: 'legendary', len: 3.0, h: 1.0, back: '#1F4E8C', belly: '#FFD84D', accent: '#FF9A2B', pattern: 'stripes', fork: true, glow: 0.4, tailH: 1.6, dorsal: 1.3 },
  // ---- night ----
  { id: 'moon_minnow', name: 'Moon Minnow', slot: 'night', rarity: 'common', len: 1.0, h: 0.34, back: '#9FB4FF', belly: '#E8EEFF', accent: '#6F86E8', pattern: 'plain', glow: 0.35 },
  { id: 'shadow_catfish', name: 'Shadow Catfish', slot: 'night', rarity: 'common', len: 1.7, h: 0.5, w: 0.65, back: '#5A5F94', belly: '#9A9FD0', accent: '#2F3358', pattern: 'plain', barbels: true, glow: 0.15 },
  { id: 'glow_tetra', name: 'Glow Tetra', slot: 'night', rarity: 'common', len: 1.0, h: 0.4, back: '#2A3A8C', belly: '#6FE3D0', accent: '#6FE3D0', pattern: 'streak', glow: 0.8 },
  { id: 'lantern_smelt', name: 'Lantern Smelt', slot: 'night', rarity: 'common', len: 1.2, h: 0.42, back: '#6B77C9', belly: '#C9D4FF', accent: '#FFC46B', pattern: 'spots', glow: 0.5 },
  { id: 'star_angler', name: 'Star Angler', slot: 'night', rarity: 'uncommon', len: 1.5, h: 1.05, w: 1.0, taper: 0.7, back: '#4A3B8C', belly: '#7A6BC0', accent: '#FFC46B', pattern: 'spots', angler: true, glow: 0.3, tailLen: 0.6, tailH: 0.7 },
  { id: 'ghost_pike', name: 'Ghost Pike', slot: 'night', rarity: 'uncommon', len: 2.4, h: 0.45, back: '#8CA0C8', belly: '#CAD5F0', accent: '#4E628F', pattern: 'stripes', snout: 0.4, glow: 0.12, fork: true },
  { id: 'opal_moonfish', name: 'Opal Moonfish', slot: 'night', rarity: 'rare', len: 1.6, h: 1.6, w: 0.34, taper: 0.45, back: '#86BDEE', belly: '#D6A6EE', accent: '#4FDDBB', pattern: 'patches', glow: 0.15, metal: 0.4, fork: true, dorsal: 0.8 },
  { id: 'aurora_eel', name: 'Aurora Leviathan', slot: 'night', rarity: 'legendary', type: 'eel', len: 3.3, h: 0.5, back: '#4DFFC3', belly: '#B07CFF', accent: '#FF7CD8', pattern: 'plain', glow: 0.6 },
];

/* ============================== SETUP ============================== */
const canvas = document.getElementById('c');
let renderer;
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: true });
} catch (e) {
  document.getElementById('fallback').style.display = 'flex';
  return;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;

const scene = new T.Scene();
scene.fog = new T.Fog('#ffffff', 30, 170);
const camera = new T.PerspectiveCamera(45, 1, 0.1, 1200);

// Cel shading: smooth surfaces lit in a few hard bands, plus dark outlines.
const toonSteps = new T.DataTexture(new Uint8Array([
  100, 100, 100, 255, 152, 152, 152, 255, 204, 204, 204, 255, 250, 250, 250, 255]), 4, 1, T.RGBAFormat);
toonSteps.minFilter = toonSteps.magFilter = T.NearestFilter;
toonSteps.generateMipmaps = false;
toonSteps.needsUpdate = true;
// Rim light: a hard-edged colored glint on the back edge of objects, so they pop from the background.
const rimColorU = { value: new T.Color('#ffffff') };
const rimDirU = { value: new T.Vector3(0, 0, 1) };
const rimKU = { value: 0.55 };
const RIM_WORLD_DIR = new T.Vector3(0.55, 0.6, -0.65).normalize();
function applyRim(m) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRimColor = rimColorU; sh.uniforms.uRimDir = rimDirU; sh.uniforms.uRimK = rimKU;
    sh.fragmentShader = 'uniform vec3 uRimColor; uniform vec3 uRimDir; uniform float uRimK;\n' + sh.fragmentShader.replace(
      '#include <output_fragment>',
      'float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);\n' +
      'outgoingLight += uRimColor * step(0.6, rimF) * step(0.12, dot(normalize(normal), uRimDir)) * uRimK;\n#include <output_fragment>'
    );
  };
  m.customProgramCacheKey = () => 'toon-rim';
}
const mat = (color, o) => {
  const opts = Object.assign({ color, gradientMap: toonSteps }, o || {});
  const rim = opts.rim !== false;
  delete opts.rim;
  const m = new T.MeshToonMaterial(opts);
  if (rim) applyRim(m);
  return m;
};
const ico = (r, detail) => new T.SphereGeometry(r, 12 + (detail || 0) * 4, 8 + (detail || 0) * 3);

const outlineColor = new T.Color('#222244');
const outlineUniform = { value: outlineColor };   // shared by every outline, tinted per time of day
function outlineMaterial(thick, center, scale) {
  const m = new T.MeshBasicMaterial({ side: T.BackSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uThick = { value: thick };
    sh.uniforms.uCenter = { value: center };
    sh.uniforms.uScale = { value: scale };
    sh.uniforms.uOutline = outlineUniform;
    sh.vertexShader = 'uniform float uThick; uniform vec3 uCenter; uniform vec3 uScale;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n vec3 dw = normalize((transformed - uCenter) * uScale + vec3(0.00001)); transformed += dw * uThick / uScale;'
    );
    sh.fragmentShader = 'uniform vec3 uOutline;\n' + sh.fragmentShader.replace(
      'vec4 diffuseColor = vec4( diffuse, opacity );',
      'vec4 diffuseColor = vec4( uOutline, opacity );'
    );
  };
  m.customProgramCacheKey = () => 'cel-outline';
  return m;
}
// Adds an outline shell to every lit mesh under root (skip meshes flagged noOutline).
function addOutlines(root, scale) {
  const list = [];
  root.traverse((o) => { if (o.isMesh && !o.userData.noOutline && !o.userData.isOutline && !o.userData.outlined && o.material && !o.material.isMeshBasicMaterial) list.push(o); });
  list.forEach((o) => {
    o.userData.outlined = true;
    o.geometry.computeBoundingBox();
    const bb = o.geometry.boundingBox, size = new T.Vector3(), c = new T.Vector3();
    bb.getSize(size); bb.getCenter(c);
    const r = size.multiply(o.scale).length() / 2;
    // line weight follows object size: bold on the boat, fine on eyes, buttons and fins
    const k = Math.min(1, Math.max(0, (r - 0.08) / 1.4));
    const thick = (0.011 + 0.034 * k * k * (3 - 2 * k)) * (scale || 1);
    const ol = new T.Mesh(o.geometry, outlineMaterial(thick, c, o.scale.clone()));
    ol.userData.isOutline = true;
    ol.renderOrder = o.renderOrder;
    o.add(ol);
  });
}

function mesh(geo, m, x, y, z) {
  const me = new T.Mesh(geo, m);
  me.position.set(x || 0, y || 0, z || 0);
  me.castShadow = true;
  return me;
}
function limb(a, b, r1, r2, m, seg) {
  const A = new T.Vector3(a[0], a[1], a[2]), B = new T.Vector3(b[0], b[1], b[2]);
  const d = B.clone().sub(A), len = d.length();
  const me = new T.Mesh(new T.CylinderGeometry(r2, r1, len, (seg || 6) < 8 ? 10 : seg), m);
  me.position.copy(A).add(B).multiplyScalar(0.5);
  me.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  me.castShadow = true;
  return me;
}
function hashf(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

function makeGlowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(c);
}
const glowTex = makeGlowTex();
function glowSprite(color, scale, opacity) {
  const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: opacity == null ? 1 : opacity, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.set(scale, scale, 1);
  return s;
}

/* ============================== SKY, SUN, STARS ============================== */
const skyU = { top: { value: new T.Color() }, hor: { value: new T.Color() } };
const sky = new T.Mesh(new T.SphereGeometry(500, 24, 16), new T.ShaderMaterial({
  uniforms: skyU, side: T.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying float vY; void main(){ float t = smoothstep(0.0, 0.5, vY); gl_FragColor = vec4(mix(hor, top, t), 1.0); }',
}));
sky.renderOrder = -10;
scene.add(sky);

const sunGroup = new T.Group();
const sunDisc = new T.Mesh(new T.SphereGeometry(1, 20, 14), new T.MeshBasicMaterial({ color: '#fff', fog: false }));
const sunGlow = glowSprite('#fff', 6, 0.9);
sunGroup.add(sunDisc, sunGlow);
scene.add(sunGroup);

const starGeo = new T.BufferGeometry();
{
  const n = 420, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = Math.random() * Math.PI * 2, y = 0.06 + Math.random() * 0.94, r = Math.sqrt(1 - y * y);
    a[i * 3] = Math.cos(u) * r * 470; a[i * 3 + 1] = y * 470; a[i * 3 + 2] = Math.sin(u) * r * 470;
  }
  starGeo.setAttribute('position', new T.BufferAttribute(a, 3));
}
const stars = new T.Points(starGeo, new T.PointsMaterial({ color: '#ffffff', size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
scene.add(stars);

/* ============================== LIGHTS ============================== */
const hemi = new T.HemisphereLight('#fff', '#888', 1);
scene.add(hemi);
const dirLight = new T.DirectionalLight('#fff', 1);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
Object.assign(dirLight.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 80 });
dirLight.shadow.bias = -0.0006;
dirLight.shadow.normalBias = 0.03;
scene.add(dirLight, dirLight.target);
const lanternLight = new T.PointLight('#FFC46B', 0, 14, 1.6);
scene.add(lanternLight);

/* ============================== WATER ============================== */
function waveH(x, z, t) {
  return 0.13 * Math.sin(x * 0.31 + t * 0.8) + 0.09 * Math.sin(z * 0.47 + t * 1.1 + 1.3) +
         0.05 * Math.sin((x + z) * 0.9 + t * 1.6) + 0.03 * Math.sin((x - z * 1.3) * 1.6 + t * 2.1);
}
const wg = new T.PlaneGeometry(100, 100, 70, 70);
wg.rotateX(-Math.PI / 2);
const wPos = wg.attributes.position;
const wBase = new Float32Array(wPos.array);
// stepped (cel) shading: smooth waves, hard light bands, no visible triangles
// depth tint: lighter and greener around the boat, darker and bluer farther out, with slow patches
{
  const col = new Float32Array(wPos.count * 3);
  for (let i = 0; i < wPos.count; i++) {
    const x = wBase[i * 3], z = wBase[i * 3 + 2];
    const d = Math.hypot(x - 1.5, z), near = Math.exp(-(d * d) / 150), far = Math.min(1, d / 52);
    const patch = Math.sin(x * 0.11 + 1.3) * Math.sin(z * 0.13 - 0.7);
    col[i * 3] = (0.78 + 0.34 * near + 0.05 * patch) * (1 - 0.2 * far);
    col[i * 3 + 1] = (0.84 + 0.26 * near + 0.05 * patch) * (1 - 0.14 * far);
    col[i * 3 + 2] = (0.96 + 0.06 * near) * (1 - 0.04 * far);
  }
  wg.setAttribute('color', new T.BufferAttribute(col, 3));
}
const waterMat = new T.MeshToonMaterial({ color: '#27B0B0', gradientMap: toonSteps, vertexColors: true, transparent: true, opacity: 0.88 });
const water = new T.Mesh(wg, waterMat);
water.receiveShadow = true;
water.frustumCulled = false;
scene.add(water);
const deepMat = new T.MeshBasicMaterial({ color: '#27B0B0' });
const deep = new T.Mesh(new T.PlaneGeometry(1400, 1400), deepMat);
deep.rotation.x = -Math.PI / 2; deep.position.y = -1.3;
scene.add(deep);

// white wave dashes drawn on top of the water, sharing the animated surface
function makeFoamTex() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const x = hashf(i * 1.7) * S, y = hashf(i * 3.3 + 5) * S, r = 10 + hashf(i * 5.1) * 18;
    const a0 = hashf(i * 7.7) * 6.28, len = 0.7 + hashf(i * 9.1) * 0.6;
    g.lineWidth = 2 + hashf(i * 2.3) * 2;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      g.beginPath(); g.arc(x + ox, y + oy, r, a0, a0 + len); g.stroke();
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}
const foamTex = makeFoamTex();
const foam = new T.Mesh(wg, new T.MeshBasicMaterial({ map: foamTex, transparent: true, opacity: 0.4, depthWrite: false }));
foam.position.y = 0.035;
foam.frustumCulled = false;
scene.add(foam);
function updateWater(t) {
  const p = wPos.array;
  for (let i = 0; i < p.length; i += 3) p[i + 1] = waveH(wBase[i], wBase[i + 2], t);
  wPos.needsUpdate = true;
  wg.computeVertexNormals();
  foamTex.offset.set(t * 0.012, t * 0.007);
}

/* ============================== BACKDROP: hills, clouds, fireflies ============================== */
const hillMat = mat('#E58F86', { rim: false });
const hills = new T.Group();
for (let i = 0; i < 9; i++) {
  const g = ico(1, 1);
  const m = new T.Mesh(g, hillMat);
  const k = hashf(i + 3);
  m.scale.set(16 + k * 16, 5 + hashf(i + 9) * 6, 10 + hashf(i + 15) * 8);
  m.position.set(-120 + i * 30 + (hashf(i + 21) - 0.5) * 14, -1.5, -95 - hashf(i + 27) * 45);
  hills.add(m);
}
scene.add(hills);

const cloudMat = mat('#fff', { rim: false });
const clouds = new T.Group();
for (let i = 0; i < 9; i++) {
  const c = new T.Group();
  const n = 3 + Math.floor(hashf(i + 40) * 3);
  for (let j = 0; j < n; j++) {
    const b = new T.Mesh(ico(1, 1), cloudMat);
    const s = 3 + hashf(i * 7 + j) * 3.5;
    b.scale.set(s * 1.4, s * 0.7, s);
    b.position.set((j - n / 2) * 4.2, hashf(i * 5 + j + 2) * 1.2, (hashf(i + j * 3) - 0.5) * 2);
    c.add(b);
  }
  c.position.set(-150 + i * 36 + hashf(i) * 10, 16 + hashf(i + 60) * 14, -70 - hashf(i + 80) * 80);
  c.userData.speed = 0.6 + hashf(i + 90) * 0.8;
  clouds.add(c);
}
scene.add(clouds);

const FF = 46;
const ffBase = new Float32Array(FF * 3), ffPos = new Float32Array(FF * 3);
for (let i = 0; i < FF; i++) {
  ffBase[i * 3] = -11 + Math.random() * 24; ffBase[i * 3 + 1] = 0.8 + Math.random() * 5; ffBase[i * 3 + 2] = -7 + Math.random() * 11;
}
const ffGeo = new T.BufferGeometry();
ffGeo.setAttribute('position', new T.BufferAttribute(ffPos, 3));
const fireflies = new T.Points(ffGeo, new T.PointsMaterial({ color: '#FFE98A', size: 0.42, map: glowTex, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
fireflies.frustumCulled = false;
scene.add(fireflies);

/* ============================== BOAT ============================== */
// Smooth rounded hull: a bowl cross-section swept along the boat, painted in crisp bands.
function buildHull() {
  const N = 28, P = 13, LEN = 4.4, pos = [], idx = [], edges = [[], []];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), x = (t - 0.5) * LEN, u = Math.abs(t - 0.5) * 2;
    const w = 0.88 * Math.pow(Math.max(0, 1 - u * u), 0.55);
    const sheer = 0.62 + 0.38 * u * u, keel = 0.02 + 0.5 * Math.pow(u, 3), depth = sheer - keel;
    for (let j = 0; j < P; j++) {
      const th = Math.PI * (1 - j / (P - 1));
      pos.push(x, sheer - depth * Math.sin(th), w * Math.cos(th));
    }
    edges[0].push(new T.Vector3(x, sheer + 0.01, -w));
    edges[1].push(new T.Vector3(x, sheer + 0.01, w));
  }
  for (let i = 0; i < N - 1; i++) {
    for (let j = 0; j < P - 1; j++) {
      const a = i * P + j, b = a + 1, c = (i + 1) * P + j + 1, d = (i + 1) * P + j;
      idx.push(a, c, b, a, d, c);
    }
  }
  let g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g = g.toNonIndexed();
  const cream = new T.Color('#F6E8C8'), body = new T.Color('#D2703F'), low = new T.Color('#A9532F');
  const col = new Float32Array(g.attributes.position.count * 3);
  const segs = new Uint8Array(col.length / 9);        // which paint band each triangle is in (0 trim, 1 body, 2 lower hull), for repainting
  for (let tri = 0; tri < col.length / 9; tri++) {
    const q = tri >> 1, j = q % (P - 1), m = Math.min(j, P - 2 - j);
    segs[tri] = m === 0 ? 0 : (m <= 2 ? 1 : 2);
    const c = m === 0 ? cream : (m <= 2 ? body : low);
    for (let k = 0; k < 3; k++) { const o = (tri * 3 + k) * 3; col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b; }
  }
  g.setAttribute('color', new T.BufferAttribute(col, 3));
  return { geo: g, edges, segs };
}

const COS = {};   // handles to the colored parts, so the Wardrobe can recolor them
const boat = new T.Group();
const boatTilt = new T.Group();   // gets the wave rocking
boat.add(boatTilt);
{
  const { geo, edges, segs } = buildHull();
  COS.paintHull = (bodyHex, lowHex) => {
    const body = new T.Color(bodyHex), low = new T.Color(lowHex), trim = new T.Color('#F6E8C8'), a = geo.attributes.color.array;
    for (let tri = 0; tri < segs.length; tri++) {
      const c = segs[tri] === 0 ? trim : (segs[tri] === 1 ? body : low);
      for (let k = 0; k < 3; k++) { const o = (tri * 3 + k) * 3; a[o] = c.r; a[o + 1] = c.g; a[o + 2] = c.b; }
    }
    geo.attributes.color.needsUpdate = true;
  };
  const hull = new T.Mesh(geo, mat('#ffffff', { vertexColors: true, side: T.DoubleSide }));
  hull.castShadow = true; hull.receiveShadow = true;
  boatTilt.add(hull);
  const liner = new T.Mesh(geo, mat('#EBCB96', { side: T.DoubleSide }));
  liner.scale.set(0.95, 0.86, 0.9); liner.position.y = 0.06;
  liner.userData.noOutline = true;
  boatTilt.add(liner);
  const cream = mat('#F6E8C8');
  edges.forEach((pts) => {
    const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, 0.055, 8, false), cream);
    tube.castShadow = true;
    boatTilt.add(tube);
  });
  const wood = mat('#DDA567');
  boatTilt.add(mesh(new T.BoxGeometry(0.55, 0.08, 1.3), wood, -0.42, 0.43, 0));
  boatTilt.add(mesh(new T.BoxGeometry(0.5, 0.08, 1.15), wood, 1.15, 0.45, 0));
  // bucket
  boatTilt.add(mesh(new T.CylinderGeometry(0.22, 0.17, 0.34, 8), mat('#8FA4B8'), 1.35, 0.66, 0.0));
  boatTilt.add(mesh(new T.CylinderGeometry(0.2, 0.2, 0.03, 8), mat('#5E7388'), 1.35, 0.84, 0.0));
  // lantern post
  const post = mat('#8A5A33');
  boatTilt.add(limb([-1.75, 0.45, 0], [-1.75, 1.95, 0], 0.05, 0.04, post));
  boatTilt.add(limb([-1.75, 1.95, 0], [-1.45, 1.95, 0], 0.03, 0.03, post));
  boatTilt.add(limb([-1.45, 1.95, 0], [-1.45, 1.85, 0], 0.012, 0.012, post, 4));
}
const lanternMat = mat('#7A5A20', { emissive: '#FFC46B', emissiveIntensity: 0.2 });
const lantern = mesh(new T.CylinderGeometry(0.13, 0.15, 0.3, 6), lanternMat, -1.45, 1.68, 0);
boatTilt.add(lantern);
boatTilt.add(mesh(new T.ConeGeometry(0.18, 0.12, 6), mat('#3E2F1C'), -1.45, 1.89, 0));
const lanternGlow = glowSprite('#FFC46B', 3.2, 0);
lanternGlow.position.set(-1.45, 1.68, 0);
boatTilt.add(lanternGlow);

/* fisherman: a chubby polar bear (see the reference photos: big round head, no neck, bead eyes, tiny nose) */
const rodTip = new T.Object3D();
const fisherHead = new T.Group();
{
  const fur = mat('#F2F7FC'), pink = mat('#F2B3BC'), nose = mat('#2B2A3C'), eyeM = mat('#2B2A3C');
  const coat = mat('#F4B22E'), coatDark = mat('#D98A1F'), hatM = mat('#F7CB3E'), band = mat('#D9503A'), dark = mat('#2B2A4C');
  const f = new T.Group();
  COS.coat = coat; COS.coatDark = coatDark; COS.hat = hatM; COS.band = band;
  const sph = (r, m, x, y, z, sx, sy, sz) => {
    const me = mesh(ico(r, 1), m, x, y, z);
    me.scale.set(sx || 1, sy || 1, sz || 1);
    return me;
  };
  const coatG = new T.Group(), hatG = new T.Group(), earG = new T.Group();

  // body: pear shape, wide at the bottom, with a round tail
  f.add(sph(0.52, fur, -0.46, 0.66, 0, 0.92, 1.0, 1.0));
  f.add(sph(0.43, fur, -0.44, 1.12, 0, 0.88, 0.95, 1.0));
  f.add(sph(0.13, fur, -0.98, 0.5, 0));
  // optional raincoat: a shell over the body
  coatG.add(sph(0.55, coat, -0.46, 0.72, 0, 0.93, 0.88, 1.03));
  coatG.add(sph(0.45, coat, -0.44, 1.12, 0, 0.9, 0.88, 1.03));
  coatG.add(mesh(new T.CylinderGeometry(0.34, 0.4, 0.1, 14), coatDark, -0.42, 1.44, 0));
  [[1.2, -0.17], [0.98, -0.12], [0.76, -0.13]].forEach((p) => coatG.add(sph(0.035, dark, p[1], p[0], 0)));
  f.add(coatG);

  // head: big, merges into the shoulders (no neck), turned toward the camera
  fisherHead.position.set(-0.4, 1.62, 0);
  fisherHead.rotation.y = -0.45;
  const H = fisherHead;
  H.add(sph(0.47, fur, 0, 0, 0, 1.0, 0.92, 1.05));
  H.add(sph(0.14, fur, 0.4, -0.11, 0, 1.0, 0.8, 0.95));                // small muzzle
  H.add(sph(0.052, nose, 0.53, -0.04, 0, 1.0, 0.75, 1.25));           // tiny nose
  [-1, 1].forEach((s) => {
    H.add(sph(0.047, eyeM, 0.4, 0.06, s * 0.21, 0.7, 1.15, 1));        // wide-set bead eyes
    earG.add(sph(0.13, fur, -0.1, 0.4, s * 0.3, 0.85, 1, 1));          // round ears
    earG.add(sph(0.08, pink, -0.04, 0.41, s * 0.3, 0.5, 0.95, 0.9));
  });
  H.add(earG);
  // optional beanie (hides the ears)
  hatG.add(sph(0.43, hatM, 0, 0.25, 0, 1.0, 0.7, 1.08));
  const hb = mesh(new T.TorusGeometry(0.42, 0.06, 8, 24), band, 0, 0.16, 0);
  hb.rotation.x = Math.PI / 2;
  hb.scale.set(1, 1.07, 1);
  hatG.add(hb);
  hatG.add(sph(0.1, band, 0, 0.57, 0));
  H.add(hatG);
  f.add(H);

  // stubby legs and round feet
  [-1, 1].forEach((s) => {
    f.add(limb([-0.46, 0.4, s * 0.22], [-0.1, 0.2, s * 0.22], 0.2, 0.17, fur));
    f.add(sph(0.17, fur, 0.0, 0.14, s * 0.22, 1.35, 0.7, 1.05));
  });

  // arms hold the rod: fur arms with optional sleeves and round paws
  [-1, 1].forEach((s) => f.add(sph(0.18, fur, -0.46, 1.1, s * 0.4)));
  const near = [[-0.46, 1.1, 0.4], [-0.12, 0.98, 0.5], [0.17, 1.1, 0.27]];
  const far = [[-0.46, 1.1, -0.4], [-0.2, 0.92, -0.22], [0.09, 1.06, 0.15]];
  [near, far].forEach((a) => {
    f.add(limb(a[0], a[1], 0.14, 0.12, fur));
    f.add(limb(a[1], a[2], 0.12, 0.11, fur));
    f.add(sph(0.13, fur, a[1][0], a[1][1], a[1][2]));
    f.add(sph(0.12, fur, a[2][0] + 0.03, a[2][1] + 0.02, a[2][2]));
    coatG.add(limb(a[0], a[1], 0.16, 0.14, coat));
    coatG.add(sph(0.15, coat, a[1][0], a[1][1], a[1][2]));
  });

  // rod and reel
  f.add(limb([-0.25, 0.84, 0.2], [0.55, 1.4, 0.24], 0.05, 0.032, dark));
  f.add(limb([0.55, 1.4, 0.24], [2.7, 2.75, 0.3], 0.032, 0.01, mat('#7A4E2A'), 5));
  f.add(mesh(new T.CylinderGeometry(0.075, 0.075, 0.07, 10), mat('#C9CFE0'), 0.26, 1.3, 0.36));
  rodTip.position.set(2.7, 2.75, 0.3);
  f.add(rodTip);

  COS.setWear = (coatOn, hatOn) => { coatG.visible = coatOn; hatG.visible = hatOn; earG.visible = !hatOn; };
  f.scale.setScalar(1.1);
  addOutlines(f, 1.25);
  boatTilt.add(f);
}

boat.position.set(0, -0.12, 0);
scene.add(boat);
addOutlines(boat);

// bobber and line
const bobber = new T.Group();
COS.bobberTop = mat('#E8503A');
bobber.add(mesh(new T.SphereGeometry(0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), COS.bobberTop, 0, 0.02, 0));
{
  const lowerHalf = mesh(new T.SphereGeometry(0.15, 8, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#FFFFFF'), 0, 0.02, 0);
  bobber.add(lowerHalf);
  bobber.add(mesh(new T.CylinderGeometry(0.015, 0.015, 0.22, 4), mat('#2B2A4C'), 0, 0.26, 0));
}
const BOBBER_POS = new T.Vector2(4.9, 0.45);
scene.add(bobber);
addOutlines(bobber);
const LINE_N = 16;
const lineGeo = new T.BufferGeometry();
lineGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(LINE_N * 3), 3));
const line = new T.Line(lineGeo, new T.LineBasicMaterial({ color: '#F4F4F4', transparent: true, opacity: 0.9 }));
line.frustumCulled = false;
scene.add(line);
function updateLine() {
  const a = new T.Vector3();
  rodTip.getWorldPosition(a);
  const b = new T.Vector3(bobber.position.x, bobber.position.y + 0.45, bobber.position.z);
  const p = lineGeo.attributes.position;
  for (let i = 0; i < LINE_N; i++) {
    const t = i / (LINE_N - 1);
    p.setXYZ(i, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 0.45, a.z + (b.z - a.z) * t);
  }
  p.needsUpdate = true;
}

// ripples around boat and bobber
const ripples = [];
function makeRipple(sx, sz) {
  const m = new T.Mesh(new T.RingGeometry(0.93, 1, 48), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.userData = { sx, sz };
  scene.add(m);
  return m;
}
for (let i = 0; i < 3; i++) { const r = makeRipple(3.3, 1.5); r.userData.cx = 0; r.userData.cz = 0; r.userData.ph = i / 3; ripples.push(r); }
for (let i = 0; i < 2; i++) { const r = makeRipple(0.9, 0.9); r.userData.cx = BOBBER_POS.x; r.userData.cz = BOBBER_POS.y; r.userData.ph = i / 2; ripples.push(r); }
function updateRipples(t) {
  ripples.forEach((r) => {
    const k = ((t * 0.28 + r.userData.ph) % 1);
    const s = 0.55 + k * 0.75;
    r.scale.set(r.userData.sx * s, r.userData.sz * s, 1);
    r.position.set(r.userData.cx, waveH(r.userData.cx, r.userData.cz, t) + 0.05, r.userData.cz);
    r.material.opacity = 0.35 * (1 - k) * Math.min(1, k * 6);
  });
}

/* ============================== FISH BUILDER ============================== */
const _c1 = new T.Color(), _c2 = new T.Color(), _c3 = new T.Color(), _tmp = new T.Color();
function buildFish(sp) {
  if (sp.type === 'eel') return buildEel(sp);
  const L = sp.len, H = sp.h, W = sp.w || sp.h * 0.55;
  const g = new T.Group();
  let geo = new T.SphereGeometry(1, 28, 18);
  geo.rotateZ(Math.PI / 2);
  const pos = geo.attributes.position, nrm = geo.attributes.normal;
  const taper = sp.taper == null ? 0.55 : sp.taper;
  const a2 = (L / 2) * (L / 2), b2 = (H / 2) * (H / 2), c2 = (W / 2) * (W / 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    let y = pos.getY(i), z = pos.getZ(i);
    const f = x < 0 ? 1 - taper * Math.pow(-x, 1.3) : 1 - 0.25 * x * x;
    y *= f; z *= f;
    const px = x * L / 2, py = y * H / 2, pz = z * W / 2;
    pos.setXYZ(i, px, py, pz);
    // smooth ellipsoid normals, so the body has no seams or facets
    const nx = px / a2, ny = py / (b2 * f * f + 1e-6), nz = pz / (c2 * f * f + 1e-6), nl = Math.hypot(nx, ny, nz) || 1;
    nrm.setXYZ(i, nx / nl, ny / nl, nz / nl);
  }
  geo = geo.toNonIndexed();   // keeps the smooth normals, lets each triangle take its own paint color
  const pos2 = geo.attributes.position;
  const back = _c1.set(sp.back).clone(), belly = _c2.set(sp.belly).clone(), accent = _c3.set(sp.accent).clone();
  const seed = sp.id.length * 13.7;
  const col = new Float32Array(pos2.count * 3);
  for (let f = 0; f < pos2.count / 3; f++) {
    let cx = 0, cy = 0;
    for (let k = 0; k < 3; k++) { cx += pos2.getX(f * 3 + k); cy += pos2.getY(f * 3 + k); }
    cx = cx / 3 / (L / 2); cy = cy / 3 / (H / 2);
    const isBelly = cy < -0.18;
    _tmp.copy(isBelly ? belly : back);
    const pat = sp.pattern;
    if (pat === 'stripes') { if (Math.floor((cx + 1) * 3.5) % 2 === 1 && !isBelly) _tmp.copy(accent); }
    else if (pat === 'spots') {
      const fx = (cx + 1) * 3.2, fy = (cy + 1) * 2.4, ix = Math.floor(fx), iy = Math.floor(fy);
      const dx = fx - ix - 0.5, dy = fy - iy - 0.5;
      if (hashf(ix * 13 + iy * 7 + seed) < 0.55 && dx * dx + dy * dy < 0.12 && cy > -0.5) _tmp.copy(accent);
    }
    else if (pat === 'bands') { if ((cx > 0.28 && cx < 0.5) || (cx > -0.25 && cx < -0.05)) _tmp.copy(accent); }
    else if (pat === 'patches') { if (hashf(Math.floor((cx + 1) * 2.2) * 3 + Math.floor((cy + 1) * 1.6) + seed) < 0.42) _tmp.copy(accent); }
    else if (pat === 'gradient') { if (!isBelly) _tmp.lerp(accent, Math.min(1, Math.max(0, (cx + 1) / 2)) * 0.8); }
    else if (pat === 'streak') { if (Math.abs(cy + 0.05) < 0.2) _tmp.copy(accent); }
    for (let k = 0; k < 3; k++) { const i = (f * 3 + k) * 3; col[i] = _tmp.r; col[i + 1] = _tmp.g; col[i + 2] = _tmp.b; }
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  const bodyMat = mat('#ffffff', { vertexColors: true, emissive: sp.accent, emissiveIntensity: (sp.glow || 0) * 0.8 });
  const body = new T.Mesh(geo, bodyMat);
  body.castShadow = true;
  g.add(body);

  const finCol = sp.fin || sp.accent;
  const finMat = mat(finCol, { side: T.DoubleSide, emissive: finCol, emissiveIntensity: (sp.glow || 0) * 0.7 });
  const coneGeo = (r, h, seg) => new T.ConeGeometry(r, h, seg);
  // dorsal fin
  const dorsal = sp.dorsal == null ? 1 : sp.dorsal;
  if (dorsal > 0) {
    const d = new T.Mesh(coneGeo(1, 1, 3), finMat);
    d.scale.set(L * 0.17, H * 0.55 * dorsal, 0.07);
    d.position.set(-L * 0.04, H * 0.5 + H * 0.2 * dorsal - H * 0.04, 0);
    g.add(d);
  }
  // tail
  const tail = new T.Group();
  tail.position.set(-L * 0.46, 0, 0);
  const tl = L * 0.36 * (sp.tailLen || 1), th = H * 0.95 * (sp.tailH || 1);
  const tg = coneGeo(1, 1, 3); tg.rotateZ(-Math.PI / 2); tg.translate(-0.5, 0, 0);
  if (sp.fork) {
    [-1, 1].forEach((s) => {
      const lobe = new T.Mesh(tg, finMat);
      lobe.scale.set(tl, th * 0.6, 0.06);
      lobe.rotation.z = s * 0.5;
      tail.add(lobe);
    });
  } else {
    const fan = new T.Mesh(tg, finMat);
    fan.scale.set(tl, th, 0.06);
    tail.add(fan);
  }
  g.add(tail);
  // pectoral fins
  [-1, 1].forEach((s) => {
    const pf = new T.Mesh(coneGeo(1, 1, 3), finMat);
    pf.scale.set(L * 0.07, H * 0.3, 0.05);
    pf.position.set(L * 0.14, -H * 0.12, s * W * 0.46);
    pf.rotation.z = 2.3; pf.rotation.x = s * 0.6;
    g.add(pf);
  });
  // eyes
  const eyeR = Math.min(0.1, H * 0.2);
  [-1, 1].forEach((s) => {
    const ex = L / 2 * 0.62, ey = H / 2 * 0.3, ez = W / 2 * 0.72;
    const e = new T.Mesh(ico(eyeR, 1), mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.3 }));
    e.position.set(ex, ey, s * ez);
    const p = new T.Mesh(ico(eyeR * 0.55, 0), new T.MeshBasicMaterial({ color: '#1B1F4B' }));
    p.position.set(ex + eyeR * 0.45, ey, s * (ez + eyeR * 0.3));
    g.add(e, p);
  });
  // snout / spear
  if (sp.snout) {
    const sl = L * sp.snout;
    const sg = new T.ConeGeometry(Math.min(H, W) * 0.22, sl, 5); sg.rotateZ(-Math.PI / 2); sg.translate(sl / 2, 0, 0);
    const sn = new T.Mesh(sg, mat(sp.snoutColor || sp.accent));
    sn.position.set(L / 2 * 0.9, -H * 0.02, 0);
    sn.castShadow = true;
    g.add(sn);
  }
  // catfish whiskers
  if (sp.barbels) {
    const wm = mat(sp.accent);
    [-1, 1].forEach((s) => {
      g.add(limb([L * 0.46, -H * 0.12, s * W * 0.2], [L * 0.62, -H * 0.4, s * W * 0.6], 0.025, 0.012, wm, 4));
      g.add(limb([L * 0.44, -H * 0.18, s * W * 0.12], [L * 0.58, -H * 0.6, s * W * 0.35], 0.022, 0.01, wm, 4));
    });
  }
  // angler lure + teeth
  if (sp.angler) {
    const sm = mat('#2B2A4C');
    g.add(limb([L * 0.16, H * 0.46, 0], [L * 0.32, H * 0.82, 0], 0.03, 0.02, sm, 4));
    g.add(limb([L * 0.32, H * 0.82, 0], [L * 0.6, H * 0.88, 0], 0.02, 0.016, sm, 4));
    const lure = new T.Mesh(ico(0.09, 0), new T.MeshBasicMaterial({ color: '#FFE08A' }));
    lure.position.set(L * 0.6, H * 0.84, 0);
    g.add(lure);
    const lg = glowSprite('#FFC46B', 0.9, 0.85); lg.position.copy(lure.position); g.add(lg);
    const tm = mat('#FFFFFF');
    for (let i = 0; i < 7; i++) {
      const a = -0.75 + i * 0.25;
      const tooth = new T.Mesh(new T.ConeGeometry(0.035, 0.14, 4), tm);
      tooth.position.set(L * 0.47, Math.sin(a) * H * 0.3 - H * 0.12, Math.cos(a * 2.3) * W * 0.22 * (i % 2 ? 1 : -1));
      tooth.rotation.z = Math.PI;
      g.add(tooth);
    }
  }
  addOutlines(g, 0.85);
  const extras = addRarityFx(g, sp, L, H);
  const phase = Math.random() * 6;
  return {
    group: g, sp,
    update(t, speed) {
      const s = speed == null ? 1 : speed;
      tail.rotation.y = Math.sin(t * 7 * s + phase) * 0.45;
      body.rotation.y = Math.sin(t * 7 * s + phase + 1.2) * 0.06;
      extras(t);
    },
  };
}

function addRarityFx(g, sp, L, H) {
  const parts = [];
  if ((sp.glow || 0) >= 0.3 || sp.rarity === 'rare' || sp.rarity === 'legendary') {
    const gs = glowSprite(sp.accent, L * (sp.rarity === 'legendary' ? 2.3 : 1.6), sp.rarity === 'legendary' ? 0.5 : 0.28);
    g.add(gs);
    parts.push((t) => { gs.material.opacity = (sp.rarity === 'legendary' ? 0.4 : 0.22) + 0.12 * Math.sin(t * 2.2); });
  }
  if (sp.rarity === 'rare' || sp.rarity === 'legendary') {
    const n = sp.rarity === 'legendary' ? 16 : 7;
    const geo = new T.BufferGeometry();
    const arr = new Float32Array(n * 3);
    geo.setAttribute('position', new T.BufferAttribute(arr, 3));
    const pts = new T.Points(geo, new T.PointsMaterial({ color: sp.rarity === 'legendary' ? '#FFE08A' : '#CFF2FF', size: sp.rarity === 'legendary' ? 0.2 : 0.15, map: glowTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
    pts.frustumCulled = false;
    g.add(pts);
    parts.push((t) => {
      for (let i = 0; i < n; i++) {
        const a = t * 0.8 + i * 2.4, r = 0.55 + (i % 4) * 0.12;
        arr[i * 3] = Math.cos(a) * L * 0.55 * r;
        arr[i * 3 + 1] = Math.sin(a * 1.3 + i) * H * 0.9 + H * 0.2;
        arr[i * 3 + 2] = Math.sin(a) * 0.5 * r;
      }
      geo.attributes.position.needsUpdate = true;
      pts.material.opacity = 0.7 + 0.3 * Math.sin(t * 5 + 1);
    });
  }
  return (t) => parts.forEach((p) => p(t));
}

function buildEel(sp) {
  const g = new T.Group();
  const N = 13, L = sp.len, segs = [];
  const palette = ['#4DFFC3', '#5FC8FF', '#8F8CFF', '#C57CFF', '#FF7CD8'].map((h) => new T.Color(h));
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const r = (sp.h / 2) * (i === 0 ? 0.85 : (i === 1 ? 1.0 : 1 - Math.pow(t, 2) * 0.72));
    const c = palette[Math.min(4, Math.floor(t * 4.999))].clone().lerp(palette[Math.min(4, Math.floor(t * 4.999) + 1)], (t * 4.999) % 1);
    const m = mat(c, { emissive: c, emissiveIntensity: 0.35 });
    const s = new T.Mesh(ico(1, 1), m);
    s.scale.set(L / N * 0.78, r, r);
    s.position.x = L / 2 - i * (L / (N - 1));
    s.castShadow = true;
    g.add(s);
    segs.push(s);
    if (i > 0 && i < N - 2 && i % 2 === 0) {
      const fin = new T.Mesh(new T.ConeGeometry(1, 1, 3), mat('#FF7CD8', { emissive: '#FF7CD8', emissiveIntensity: 0.4, side: T.DoubleSide }));
      fin.scale.set(0.25, r * 0.8, 0.05);
      fin.position.set(0, r * 0.95, 0);
      s.add(fin);
      fin.scale.set(0.25 / s.scale.x * 1.2, 0.8, 0.05 / s.scale.z);
    }
  }
  [-1, 1].forEach((s) => {
    const e = new T.Mesh(ico(0.075, 0), new T.MeshBasicMaterial({ color: '#FFF3A0' }));
    e.position.set(L / 2 + 0.12, 0.1, s * 0.17);
    g.add(e);
    const gl = glowSprite('#FFF3A0', 0.45, 0.8); gl.position.copy(e.position); g.add(gl);
  });
  addOutlines(g);
  const extras = addRarityFx(g, sp, L, sp.h * 1.6);
  return {
    group: g, sp,
    update(t) {
      for (let i = 0; i < N; i++) {
        const k = i / (N - 1);
        segs[i].position.y = Math.sin(t * 2.4 - i * 0.55) * 0.2 * (0.35 + k);
        segs[i].position.z = Math.cos(t * 1.7 - i * 0.5) * 0.05 * k;
      }
      extras(t);
    },
  };
}

/* ============================== ENVIRONMENT BLENDING ============================== */
const cur = {};
ENV_COLOR_KEYS.forEach((k) => (cur[k] = new T.Color(ENV.morning[k])));
ENV_NUM_KEYS.forEach((k) => (cur[k] = ENV.morning[k]));
cur.sunPos = new T.Vector3(...ENV.morning.sunPos);
cur.dirPos = new T.Vector3(...ENV.morning.dirPos);
let fromEnv = null, toEnv = null, blend = 1, slot = 'morning';

function envCopy(src) {
  const o = {};
  ENV_COLOR_KEYS.forEach((k) => (o[k] = new T.Color(src[k])));
  ENV_NUM_KEYS.forEach((k) => (o[k] = src[k]));
  o.sunPos = new T.Vector3(...src.sunPos);
  o.dirPos = new T.Vector3(...src.dirPos);
  return o;
}
function snapshotCur() {
  const o = {};
  ENV_COLOR_KEYS.forEach((k) => (o[k] = cur[k].clone()));
  ENV_NUM_KEYS.forEach((k) => (o[k] = cur[k]));
  o.sunPos = cur.sunPos.clone();
  o.dirPos = cur.dirPos.clone();
  return o;
}
function setSlot(s, instant) {
  slot = s;
  fromEnv = snapshotCur();
  toEnv = envCopy(ENV[s]);
  blend = instant ? 1 : 0;
  document.querySelectorAll('#bar [data-slot]').forEach((b) => b.classList.toggle('on', b.dataset.slot === s));
  refreshFishSets();
}
function stepEnv(dt) {
  if (blend < 1) blend = Math.min(1, blend + dt / 1.8);
  const p = blend * blend * (3 - 2 * blend);
  ENV_COLOR_KEYS.forEach((k) => cur[k].copy(fromEnv[k]).lerp(toEnv[k], p));
  ENV_NUM_KEYS.forEach((k) => (cur[k] = fromEnv[k] + (toEnv[k] - fromEnv[k]) * p));
  cur.sunPos.copy(fromEnv.sunPos).lerp(toEnv.sunPos, p);
  cur.dirPos.copy(fromEnv.dirPos).lerp(toEnv.dirPos, p);
}
function applyEnv(t) {
  skyU.top.value.copy(cur.skyTop);
  skyU.hor.value.copy(cur.skyHorizon);
  scene.fog.color.copy(cur.fog); scene.fog.near = cur.fogNear; scene.fog.far = cur.fogFar;
  waterMat.color.copy(cur.water);
  deepMat.color.copy(cur.water).multiplyScalar(0.82);
  outlineColor.copy(cur.outline);
  rimColorU.value.copy(cur.dir).lerp(cur.skyHorizon, 0.5).multiplyScalar(1.15);
  rimKU.value = 0.45 + cur.stars * 0.25;
  hillMat.color.copy(cur.hill);
  cloudMat.color.copy(cur.cloud);
  hemi.color.copy(cur.hemiSky); hemi.groundColor.copy(cur.hemiGround); hemi.intensity = cur.hemiI;
  dirLight.color.copy(cur.dir); dirLight.intensity = cur.dirI;
  dirLight.position.copy(cur.dirPos).multiplyScalar(2);
  sunGroup.position.copy(cur.sunPos);
  sunGroup.scale.setScalar(cur.sunSize);
  sunDisc.material.color.copy(cur.sun);
  sunGlow.material.color.copy(cur.sun);
  sunGlow.material.opacity = cur.glow * 0.8;
  sunGlow.scale.set(5.5, 5.5, 1);
  stars.material.opacity = cur.stars;
  stars.visible = cur.stars > 0.01;
  fireflies.material.opacity = cur.fireflies;
  fireflies.visible = cur.fireflies > 0.01;
  lanternLight.intensity = cur.lantern * 2.4 + G.pulse * 3;
  lanternGlow.material.opacity = Math.min(1, cur.lantern * 0.9 + G.pulse * 0.6);
  lanternMat.emissiveIntensity = 0.2 + cur.lantern * 1.1;
  // fireflies drift
  for (let i = 0; i < FF; i++) {
    ffPos[i * 3] = ffBase[i * 3] + Math.sin(t * 0.5 + i) * 0.8;
    ffPos[i * 3 + 1] = ffBase[i * 3 + 1] + Math.sin(t * 0.7 + i * 1.7) * 0.5;
    ffPos[i * 3 + 2] = ffBase[i * 3 + 2] + Math.cos(t * 0.45 + i * 0.6) * 0.8;
  }
  ffGeo.attributes.position.needsUpdate = true;
}

/* ============================== FISH SETS: gallery, swimmers, leaping ============================== */
const galleryRoot = new T.Group();
scene.add(galleryRoot);
const galleryFish = {};
FISH.forEach((sp) => {
  const f = buildFish(sp);
  const s = Math.min(1, 2.6 / sp.len);
  f.group.scale.setScalar(s);
  f.group.visible = false;
  galleryRoot.add(f.group);
  galleryFish[sp.id] = f;
});
const labelsEl = document.getElementById('labels');
const labelEls = [];
for (let i = 0; i < 8; i++) {
  const d = document.createElement('div');
  d.className = 'lab'; d.style.display = 'none';
  labelsEl.appendChild(d);
  labelEls.push(d);
}
let galleryOn = false;
let swimmers = [];
function refreshFishSets() {
  // gallery layout for the current slot
  const list = FISH.filter((f) => f.slot === slot);
  FISH.forEach((sp) => (galleryFish[sp.id].group.visible = false));
  list.forEach((sp, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const gf = galleryFish[sp.id];
    gf.group.visible = true;
    gf.slotPos = new T.Vector3((col - 1.5) * 3.7, row === 0 ? 7.3 : 3.7, 0);
    gf.group.position.copy(gf.slotPos);
    const d = labelEls[i];
    d.className = 'lab r-' + sp.rarity;
    d.innerHTML = sp.name + '<small>' + sp.rarity + '</small>';
  });
  // swimmers
  swimmers.forEach((s) => scene.remove(s.fish.group));
  swimmers = [];
  const pool = list.filter((f) => f.rarity === 'common' || f.rarity === 'uncommon');
  for (let i = 0; i < 7; i++) {
    const sp = pool[i % pool.length];
    const fish = buildFish(sp);
    const dir = i % 2 ? 1 : -1;
    const sc = 0.8 + hashf(i + 5) * 0.3;
    fish.group.scale.setScalar(sc);
    fish.group.rotation.y = dir > 0 ? 0 : Math.PI;
    const s = { fish, dir, speed: 0.5 + hashf(i + 11) * 0.7, x: -12 + hashf(i + 31) * 28, y: -0.55 - hashf(i + 17) * 0.45, z: -4.5 + hashf(i + 23) * 7 };
    if (Math.abs(s.x) < 3 && Math.abs(s.z) < 2.2) s.z += 3.2;
    scene.add(fish.group);
    swimmers.push(s);
  }
}

/* ============================== EFFECTS: splash, leaping fish ============================== */
const fx = [];
const dropMat = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 });
function splash(x, z, scale, t) {
  if (window.__quiet) return;          // test mode: skip visual effects
  const y = waveH(x, z, t) + 0.06;
  const ring = new T.Mesh(new T.RingGeometry(0.9, 1, 40), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.85, side: T.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(x, y, z);
  scene.add(ring);
  let age = 0;
  fx.push((dt) => {
    age += dt;
    const k = age / 0.9;
    ring.scale.setScalar(0.2 + k * 1.8 * scale);
    ring.material.opacity = 0.85 * (1 - k);
    if (k >= 1) { scene.remove(ring); ring.geometry.dispose(); ring.material.dispose(); return false; }
    return true;
  });
  for (let i = 0; i < 12; i++) {
    const d = new T.Mesh(ico(0.06 * scale + 0.02, 0), dropMat);
    d.position.set(x, y, z);
    scene.add(d);
    const a = Math.random() * Math.PI * 2, sp = (0.8 + Math.random() * 1.6) * scale;
    const v = new T.Vector3(Math.cos(a) * sp, (2.4 + Math.random() * 2.4) * Math.sqrt(scale), Math.sin(a) * sp);
    let life = 0;
    fx.push((dt) => {
      life += dt; v.y -= 12 * dt;
      d.position.addScaledVector(v, dt);
      d.scale.setScalar(Math.max(0.01, 1 - life / 0.8));
      if (life > 0.8) { scene.remove(d); d.geometry.dispose(); return false; }
      return true;
    });
  }
}
const leapers = [];
let leapCount = 0;
function leap() {
  const list = FISH.filter((f) => f.slot === slot);
  // weighted toward the interesting ones so the demo shows variety
  const sp = list[leapCount++ % list.length];
  const fish = buildFish(sp);
  const dir = Math.random() < 0.5 ? 1 : -1;
  const x0 = (dir > 0 ? 3.2 : 8.5) + Math.random() * 1.5, z0 = -1.5 + Math.random() * 1.2;
  const L = { fish, x: x0, z: z0, y: -0.4, vx: 3.2 * dir, vy: 7.4, age: 0, dir };
  scene.add(fish.group);
  leapers.push(L);
  splash(x0, z0, 0.9, performance.now() / 1000);
}
const _fwd = new T.Vector3(1, 0, 0), _v = new T.Vector3();
function updateLeapers(dt, t) {
  for (let i = leapers.length - 1; i >= 0; i--) {
    const L = leapers[i];
    L.age += dt; L.vy -= 14 * dt;
    L.x += L.vx * dt; L.y += L.vy * dt;
    L.fish.group.position.set(L.x, L.y, L.z);
    _v.set(L.vx, L.vy, 0).normalize();
    L.fish.group.quaternion.setFromUnitVectors(_fwd, _v);
    L.fish.update(t, 2.2);
    if (L.y < -0.45 && L.vy < 0) {
      splash(L.x, L.z, 1.1, t);
      scene.remove(L.fish.group);
      leapers.splice(i, 1);
    }
  }
}

/* ============================== LOOP ============================== */
const camHome = { pos: new T.Vector3(1.9, 3.4, 10.4), look: new T.Vector3(2.2, 1.5, 0) };
const camGallery = { pos: new T.Vector3(0, 5.6, 12.8), look: new T.Vector3(0, 5.4, 0) };
const camPos = camHome.pos.clone(), camLook = camHome.look.clone();
camera.position.copy(camPos);
const _proj = new T.Vector3();

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // keep the whole boat in frame on narrow screens
  camera.fov = w / h < 1.2 ? 60 : 45;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

let last = performance.now() / 1000;
let tAcc = 0;
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now() / 1000;
  const dt = Math.min(0.05, now - last);
  last = now;
  tAcc += dt;
  const t = tAcc;

  stepEnv(dt);
  applyEnv(t);
  updateWater(t);
  updateRipples(t);

  updateGame(dt, t);

  // boat rocking and bobbing (the boat can slide sideways in the morning game)
  const bx = boat.position.x;
  for (let i = 0; i < 3; i++) ripples[i].userData.cx = bx;
  boat.position.y = -0.12 + waveH(bx, 0, t) * 0.9;
  boatTilt.rotation.z = Math.atan((waveH(bx + 1.6, 0, t) - waveH(bx - 1.6, 0, t)) / 3.2) * 0.9 - Math.max(-6, Math.min(6, G.boatVx)) * 0.012;
  boatTilt.rotation.x = -Math.atan((waveH(bx, 1, t) - waveH(bx, -1, t)) / 2) * 0.8;
  lanternLight.position.set(bx - 1.45, 1.68 + boat.position.y, 0);

  bobber.position.set(BOBBER_POS.x, waveH(BOBBER_POS.x, BOBBER_POS.y, t) - 0.03 - G.bobDip, BOBBER_POS.y);
  bobber.rotation.z = Math.sin(t * 1.9) * 0.1;
  boat.updateMatrixWorld(true);
  updateLine();

  // swimmers
  swimmers.forEach((s) => {
    s.x += s.dir * s.speed * dt;
    if (s.x > 15) s.x = -15; if (s.x < -15) s.x = 15;
    s.fish.group.position.set(s.x, s.y + Math.sin(t * 1.3 + s.speed * 9) * 0.08, s.z);
    s.fish.update(t, 0.8 + s.speed * 0.6);
  });
  // gallery
  if (galleryOn) {
    FISH.filter((f) => f.slot === slot).forEach((sp, i) => {
      const gf = galleryFish[sp.id];
      gf.group.position.y = gf.slotPos.y + Math.sin(t * 1.2 + i) * 0.12;
      gf.group.rotation.y = -0.4 + 0.3 * Math.sin(t * 0.55 + i * 0.8);
      gf.update(t, 0.7);
    });
  }
  updateLeapers(dt, t);
  for (let i = fx.length - 1; i >= 0; i--) if (!fx[i](dt)) fx.splice(i, 1);

  // clouds
  clouds.children.forEach((c) => { c.position.x += c.userData.speed * dt; if (c.position.x > 190) c.position.x = -190; });

  // visibility between modes
  const showBoat = !galleryOn;
  boat.visible = showBoat;
  bobber.visible = line.visible = showBoat && !G.hideBobber;
  ripples.forEach((r) => (r.visible = showBoat));
  swimmers.forEach((s) => (s.fish.group.visible = showBoat));
  galleryRoot.visible = galleryOn;

  // camera
  const goal = galleryOn ? camGallery : camHome;
  const k = 1 - Math.exp(-3 * dt);
  camPos.lerp(goal.pos, k); camLook.lerp(goal.look, k);
  camera.position.copy(camPos);
  if (!galleryOn) camera.position.x += Math.sin(t * 0.25) * 0.18;
  camera.position.y += Math.sin(t * 0.4) * 0.05;
  if (G.shake > 0) {
    camera.position.x += (Math.random() - 0.5) * G.shake * 0.35;
    camera.position.y += (Math.random() - 0.5) * G.shake * 0.25;
  }
  camera.lookAt(camLook);
  camera.updateMatrixWorld();
  rimDirU.value.copy(RIM_WORLD_DIR).transformDirection(camera.matrixWorldInverse);
  sky.position.copy(camera.position);

  // gallery labels
  if (galleryOn) {
    const rect = renderer.domElement.getBoundingClientRect();
    FISH.filter((f) => f.slot === slot).forEach((sp, i) => {
      const gf = galleryFish[sp.id];
      _proj.copy(gf.slotPos); _proj.y -= 1.25;
      _proj.project(camera);
      const el = labelEls[i];
      el.style.display = 'block';
      el.style.left = ((_proj.x * 0.5 + 0.5) * rect.width) + 'px';
      el.style.top = ((-_proj.y * 0.5 + 0.5) * rect.height) + 'px';
    });
  }
  renderer.render(scene, camera);
}

/* ============================== GAME RULES ============================== */
const GRAV = 12;          // gravity for leaping fish
const PENALTY = 3;        // seconds lost per miss
const GRACE = 1.2;        // seconds after a miss during which another miss costs nothing
const DAY_ENERGY = 180;   // seconds of fishing per day

// Per-rarity tuning. weight = relative chance of each fish of that rarity (about 79% common, 16% uncommon, 4% rare, 1% legendary).
//   points  : score and sell value
//   zone    : reel dial green zone, degrees out of 180
//   speed   : reel needle speed, degrees per second
//   leapT   : leaping fish air time, seconds
const RARITY = {
  common:    { weight: 0.2,  points: 10,  zone: 58, speed: 150, leapT: 1.5,  color: '#ffffff' },
  uncommon:  { weight: 0.08, points: 30,  zone: 42, speed: 190, leapT: 1.25, color: '#9FE8A8' },
  rare:      { weight: 0.04, points: 100,  zone: 30, speed: 235, leapT: 1.05, color: '#8CC8FF' },
  legendary: { weight: 0.01, points: 300, zone: 20, speed: 290, leapT: 0.9,  color: '#FFD45E' },
};
// Balance knob: the three games produce fish at different rates, so each time of day scales the points
// to keep the value of a minute roughly even. First guess only: tune after playtesting.
const SLOT_MULT = { morning: 0.93, afternoon: 1.37, night: 0.87 };
// Every catch in a row adds to a streak bonus (+4% each, up to +40%). Any miss resets it.
const STREAK_STEP = 0.04, STREAK_MAX = 10;

const MG_INFO = {
  morning:   { name: 'Leaping fish',  tip: 'Move the net under the jumping fish. Mouse, left and right arrows, or drag. Hold Space or Shift to boost. Let junk and jellyfish splash!' },
  afternoon: { name: 'Spinning reel', tip: 'When a fish bites, click, tap, or press Space while the needle is in the green. Big fish take more than one hit.' },
  night:     { name: 'Glowing lanes', tip: 'Each fish is a short phrase. Hit its notes with the arrow keys or D F J K (or tap lanes) and hold long notes. Skip the jellyfish!' },
};

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const fmtClock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const fmtTime = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

const G = {
  mode: 'planner',        // planner | countdown | play | results
  day: 1, energy: DAY_ENERGY, slot: 'morning', len: 60,
  timeLeft: 0, score: 0, caught: [], misses: 0, grace: 0, streak: 0, bestStreak: 0,
  dayScore: 0, shake: 0, pulse: 0, boatVx: 0, bobDip: 0, hideBobber: false,
  lucky: false, tide: 0, buoy: false,       // active power-ups
  chill: false, elapsed: 0,                 // Chill mode: untimed rounds, no penalty
  strikes: 0, bestRun: 0, runCleared: 0,    // Career: missed quotas this run, longest run in days, days cleared this run
  mg: null, cd: 0,
};

/* ============================== ECONOMY: money, collection, gear, power-ups ============================== */
const SAVE_KEY = 'fishing-save-v2', OLD_SAVE_KEY = 'fishing-save-v1';
const PRESTIGE = { common: 5, uncommon: 12, rare: 30, legendary: 80 };   // prestige for each new species kept
const PRESTIGE_STEP = 0.001;     // each prestige point adds 0.1% to every catch's points
const SET_BONUS = 1.1;           // completing a time of day's shelf: +10% points in that time of day
const TIDE_SECONDS = 8;
// Career: each day needs QUOTA_BASE points, growing by QUOTA_GROWTH every day. Missing a quota puts out a lantern;
// MAX_STRIKES missed quotas end the run (day, quota and strikes reset; collection, gear and money are kept).
const QUOTA_BASE = 350, QUOTA_GROWTH = 1.10, MAX_STRIKES = 3, QUOTA_BONUS_MIN = 25, QUOTA_BONUS_SHARE = 0.06;
const quotaFor = (day) => Math.round(QUOTA_BASE * Math.pow(QUOTA_GROWTH, day - 1) / 10) * 10;
// Master Angler: holding every species for the first time gives this permanent points bonus and a cash prize.
const MASTER_BONUS = 1.25, MASTER_MONEY = 1000;
const GEAR = [
  { id: 'net',     name: 'Wider net',      desc: 'Morning: the net catches fish from farther away.', costs: [1000, 2800, 6500] },
  { id: 'reel',    name: 'Steady reel',    desc: 'Afternoon: a wider green zone on the dial.',        costs: [1000, 2800, 6500] },
  { id: 'lantern', name: 'Bright lantern', desc: 'Night: more forgiving note timing.',                costs: [1000, 2800, 6500] },
];
const ITEMS = [
  { id: 'lucky', name: 'Lucky bait', desc: 'The next fish is rare or legendary.',                       cost: 250 },
  { id: 'tide',  name: 'Slow tide',  desc: '8 seconds of wider timing and slower needles.',            cost: 200 },
  { id: 'buoy',  name: 'Time buoy',  desc: 'Refunds the time penalty of your next miss.',              cost: 150 },
];
const S = { money: 0, prestige: 0, owned: {}, gear: { net: 0, reel: 0, lantern: 0 }, items: { lucky: 0, tide: 0, buoy: 0 }, inv: [], master: false, ach: {}, stats: freshStats(), cp: 0, cosOwned: {}, cosEq: {} };
let nextUid = 1;
// Lifetime numbers behind the achievements. Saved with the game.
function freshStats() {
  return {
    caught: 0, perfect: 0, bestStreak: 0, rare: 0, legendary: 0, biggest: 0, sold: 0, junkAvoided: 0, phrases100: 0,
    flawless: 0, daysCleared: 0, comebacks: 0, runsLost: 0, chillBest: 0, maxMoney: 0,
    rounds: { morning: 0, afternoon: 0, night: 0 }, bestRound: { morning: 0, afternoon: 0, night: 0 },
    used: {}, seen: {},
  };
}
function mergeStats(src) {
  const f = freshStats();
  if (!src) return f;
  Object.keys(f).forEach((k) => {
    if (src[k] === undefined) return;
    f[k] = (f[k] && typeof f[k] === 'object') ? Object.assign(f[k], src[k]) : src[k];
  });
  return f;
}
const sellValue = (sp) => RARITY[sp.rarity].points;          // base price of a species
// Every caught fish has its own size, and perfect catches are worth more.
const fishValue = (f) => Math.round(RARITY[f.sp.rarity].points * f.ratio * (f.perfect ? 1.25 : 1));
// The collection and prestige come from the fish you are holding: sell the last fish of a species and it leaves the collection.
function recalc() {
  S.owned = {};
  S.inv.forEach((f) => { S.owned[f.sp.id] = (S.owned[f.sp.id] || 0) + 1; });
  S.prestige = FISH.reduce((a, sp) => a + (S.owned[sp.id] ? PRESTIGE[sp.rarity] : 0), 0);
}
function slotComplete(slotName) { return FISH.filter((f) => f.slot === slotName).every((f) => S.owned[f.id]); }
function pointsBoost(slotName) { return (1 + S.prestige * PRESTIGE_STEP) * (slotComplete(slotName) ? SET_BONUS : 1) * (S.master ? MASTER_BONUS : 1); }
// ---- saving: two separate profiles (Career and Chill) plus data shared by both ----
// Shared: achievements, lifetime stats, career points, cosmetics, best run.
// Profile (one per mode): money, gear, power-ups, held fish, Master Angler. Career also has its run state (day, energy, strikes).
// S and G always hold the profile of the mode being played; the other profile waits in `store`.
const store = { career: null, chill: null };
function freshProfile(career) {
  const p = { money: 0, gear: { net: 0, reel: 0, lantern: 0 }, items: { lucky: 0, tide: 0, buoy: 0 }, master: false, inv: [] };
  if (career) Object.assign(p, { day: 1, energy: DAY_ENERGY, dayScore: 0, strikes: 0, cleared: 0 });
  return p;
}
function serializeLive(career) {
  const p = {
    money: S.money, gear: Object.assign({}, S.gear), items: Object.assign({}, S.items), master: S.master,
    inv: S.inv.map((f) => ({ uid: f.uid, id: f.sp.id, cm: f.cm, ratio: f.ratio, perfect: f.perfect, day: f.day, slot: f.slot })),
  };
  if (career) Object.assign(p, { day: G.day, energy: G.energy, dayScore: G.dayScore, strikes: G.strikes, cleared: G.runCleared });
  return p;
}
function applyLive(p, career) {
  S.money = p.money | 0; S.master = !!p.master;
  S.gear = Object.assign({ net: 0, reel: 0, lantern: 0 }, p.gear);
  S.items = Object.assign({ lucky: 0, tide: 0, buoy: 0 }, p.items);
  S.inv = (p.inv || []).map((r) => {
    const sp = FISH.find((f) => f.id === r.id);
    return sp ? { uid: r.uid, sp, cm: r.cm, ratio: r.ratio, perfect: !!r.perfect, day: r.day || 0, slot: r.slot || sp.slot } : null;
  }).filter(Boolean);
  nextUid = S.inv.reduce((m, f) => Math.max(m, f.uid + 1), nextUid);
  if (career) {
    G.day = p.day || 1; G.energy = typeof p.energy === 'number' ? p.energy : DAY_ENERGY; G.dayScore = p.dayScore || 0;
    G.strikes = p.strikes | 0; G.runCleared = p.cleared | 0;
  }
  recalc();
}
// the first versions kept one save for everything; it becomes the Chill profile, and Career starts fresh
function migrateV1(old) {
  const inv = [];
  if (Array.isArray(old.inv)) old.inv.forEach((r) => inv.push(r));
  else if (old.owned) Object.keys(old.owned).forEach((id) => { const sp = FISH.find((f) => f.id === id); if (sp) inv.push({ uid: nextUid++, id, cm: Math.round(sp.len * 28), ratio: 1, perfect: false, day: 0, slot: sp.slot }); });
  const chill = { money: old.money | 0, gear: old.gear, items: old.items, master: !!old.master, inv };
  return { mode: old.mode === 'chill' ? 'chill' : 'career', global: { ach: old.ach, stats: old.stats, bestRun: old.bestRun, cp: 0 }, profiles: { career: freshProfile(true), chill } };
}
function loadSave() {
  store.career = freshProfile(true); store.chill = freshProfile(false);
  S.cosEq = defaultEquip();
  try {
    let d = null;
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) d = JSON.parse(raw);
    else { const old = localStorage.getItem(OLD_SAVE_KEY); if (old) d = migrateV1(JSON.parse(old)); }
    if (!d) return;
    const gl = d.global || {};
    S.ach = gl.ach || {}; S.stats = mergeStats(gl.stats); G.bestRun = gl.bestRun | 0;
    S.cp = gl.cp | 0; S.cosOwned = gl.cosOwned || {}; S.cosEq = Object.assign(defaultEquip(), gl.cosEq);
    if (d.profiles) { if (d.profiles.career) store.career = Object.assign(freshProfile(true), d.profiles.career); if (d.profiles.chill) store.chill = Object.assign(freshProfile(false), d.profiles.chill); }
    G.chill = d.mode === 'chill';
    applyLive(G.chill ? store.chill : store.career, !G.chill);
    if (G.chill) { const c = store.career; G.day = c.day || 1; G.energy = typeof c.energy === 'number' ? c.energy : DAY_ENERGY; G.dayScore = c.dayScore || 0; G.strikes = c.strikes | 0; G.runCleared = c.cleared | 0; }
  } catch (e) { /* no save, or storage unavailable: start fresh */ }
}
function save() {
  try {
    store[G.chill ? 'chill' : 'career'] = serializeLive(!G.chill);
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      v: 2, mode: G.chill ? 'chill' : 'career',
      global: { ach: S.ach, stats: S.stats, bestRun: G.bestRun, cp: S.cp, cosOwned: S.cosOwned, cosEq: S.cosEq },
      profiles: store,
    }));
  } catch (e) { /* ignore */ }
}
// switch between the two profiles (called from the mode select)
function switchProfile(toChill) {
  if (toChill === G.chill) return;
  store[G.chill ? 'chill' : 'career'] = serializeLive(!G.chill);
  G.chill = toChill;
  applyLive(store[toChill ? 'chill' : 'career'], !toChill);
}

/* ---- achievements ---- */
// test() says when it is earned; prog() (optional) gives [current, target] for the progress shown on the screen.
const ST = () => S.stats;
const heldSpecies = () => FISH.filter((f) => S.owned[f.id]).length;
const ACH = [
  // Fishing
  { id: 'first_catch', cat: 'Fishing', name: 'First Catch', desc: 'Catch a fish.', test: () => ST().caught >= 1 },
  { id: 'fish_100', cat: 'Fishing', name: 'Hundred Club', desc: 'Catch 100 fish.', test: () => ST().caught >= 100, prog: () => [ST().caught, 100] },
  { id: 'fish_500', cat: 'Fishing', name: 'Lake Legend', desc: 'Catch 500 fish.', test: () => ST().caught >= 500, prog: () => [ST().caught, 500] },
  { id: 'streak_10', cat: 'Fishing', name: 'On a Roll', desc: 'Catch 10 fish in a row.', test: () => ST().bestStreak >= 10, prog: () => [ST().bestStreak, 10] },
  { id: 'streak_25', cat: 'Fishing', name: 'Unstoppable', desc: 'Catch 25 fish in a row.', test: () => ST().bestStreak >= 25, prog: () => [ST().bestStreak, 25] },
  { id: 'perfect_25', cat: 'Fishing', name: 'Sharpshooter', desc: 'Make 25 perfect catches.', test: () => ST().perfect >= 25, prog: () => [ST().perfect, 25] },
  { id: 'rare_first', cat: 'Fishing', name: 'Something Special', desc: 'Catch a rare fish.', test: () => ST().rare + ST().legendary >= 1 },
  { id: 'legend_first', cat: 'Fishing', name: 'Legend Spotted', desc: 'Catch a legendary fish.', test: () => ST().legendary >= 1 },
  { id: 'whopper', cat: 'Fishing', name: 'Whopper', desc: 'Catch a fish 100 cm or longer.', test: () => ST().biggest >= 100, prog: () => [ST().biggest, 100] },
  // Mini games
  { id: 'net_master', cat: 'Mini games', name: 'Net Master', desc: 'Catch 15 fish in one morning round.', test: () => ST().bestRound.morning >= 15, prog: () => [ST().bestRound.morning, 15] },
  { id: 'reel_master', cat: 'Mini games', name: 'Reel Deal', desc: 'Catch 12 fish in one afternoon round.', test: () => ST().bestRound.afternoon >= 12, prog: () => [ST().bestRound.afternoon, 12] },
  { id: 'lane_master', cat: 'Mini games', name: 'Night Owl', desc: 'Catch 10 fish in one night round.', test: () => ST().bestRound.night >= 10, prog: () => [ST().bestRound.night, 10] },
  { id: 'flawless', cat: 'Mini games', name: 'Flawless', desc: 'Finish a round with 10 or more fish and no misses.', test: () => ST().flawless >= 1 },
  { id: 'pitch_perfect', cat: 'Mini games', name: 'Pitch Perfect', desc: 'Catch a night fish with 100% accuracy.', test: () => ST().phrases100 >= 1 },
  { id: 'clean_water', cat: 'Mini games', name: 'Clean Water', desc: 'Let 50 pieces of junk and jellyfish splash.', test: () => ST().junkAvoided >= 50, prog: () => [ST().junkAvoided, 50] },
  { id: 'all_times', cat: 'Mini games', name: 'Around the Clock', desc: 'Play a round in the morning, afternoon, and night.', test: () => ST().rounds.morning > 0 && ST().rounds.afternoon > 0 && ST().rounds.night > 0, prog: () => [['morning', 'afternoon', 'night'].filter((s) => ST().rounds[s] > 0).length, 3] },
  // Collection and money
  { id: 'first_sale', cat: 'Collection and money', name: 'Open for Business', desc: 'Sell a fish.', test: () => ST().sold >= 1 },
  { id: 'pocketful', cat: 'Collection and money', name: 'Pocketful of Coins', desc: 'Have $1000 at once.', test: () => ST().maxMoney >= 1000, prog: () => [Math.min(1000, ST().maxMoney), 1000] },
  { id: 'gear_up', cat: 'Collection and money', name: 'Gear Up', desc: 'Buy a gear upgrade.', test: () => Object.keys(S.gear).some((k) => S.gear[k] >= 1) },
  { id: 'fully_equipped', cat: 'Collection and money', name: 'Fully Equipped', desc: 'Max out all three gear upgrades.', test: () => GEAR.every((g) => S.gear[g.id] >= g.costs.length), prog: () => [GEAR.reduce((a, g) => a + S.gear[g.id], 0), GEAR.length * 3] },
  { id: 'handy', cat: 'Collection and money', name: 'Handy', desc: 'Use each power-up once.', test: () => ITEMS.every((it) => ST().used[it.id]), prog: () => [ITEMS.filter((it) => ST().used[it.id]).length, ITEMS.length] },
  { id: 'half_lake', cat: 'Collection and money', name: 'Half the Lake', desc: 'Hold 12 different species.', test: () => heldSpecies() >= 12, prog: () => [heldSpecies(), 12] },
  { id: 'set_morning', cat: 'Collection and money', name: 'Sunrise Shelf', desc: 'Complete the morning shelf.', test: () => slotComplete('morning'), prog: () => [FISH.filter((f) => f.slot === 'morning' && S.owned[f.id]).length, 8] },
  { id: 'set_afternoon', cat: 'Collection and money', name: 'Daylight Shelf', desc: 'Complete the afternoon shelf.', test: () => slotComplete('afternoon'), prog: () => [FISH.filter((f) => f.slot === 'afternoon' && S.owned[f.id]).length, 8] },
  { id: 'set_night', cat: 'Collection and money', name: 'Moonlight Shelf', desc: 'Complete the night shelf.', test: () => slotComplete('night'), prog: () => [FISH.filter((f) => f.slot === 'night' && S.owned[f.id]).length, 8] },
  { id: 'master', cat: 'Collection and money', name: 'Master Angler', desc: 'Hold every species at once.', test: () => S.master },
  // Career and Chill
  { id: 'day_3', cat: 'Career and Chill', name: 'Settling In', desc: 'Clear the quota on 3 days.', test: () => ST().daysCleared >= 3, prog: () => [ST().daysCleared, 3] },
  { id: 'day_10', cat: 'Career and Chill', name: 'Regular', desc: 'Clear the quota on 10 days.', test: () => ST().daysCleared >= 10, prog: () => [ST().daysCleared, 10] },
  { id: 'comeback', cat: 'Career and Chill', name: 'Back from the Brink', desc: 'Meet a quota with only one lantern left.', test: () => ST().comebacks >= 1 },
  { id: 'lights_out', cat: 'Career and Chill', name: 'Lights Out', desc: 'Lose all three lanterns.', test: () => ST().runsLost >= 1 },
  { id: 'chill_long', cat: 'Career and Chill', name: 'Take Your Time', desc: 'Fish for 5 minutes in one Chill round.', test: () => ST().chillBest >= 300, prog: () => [Math.floor(ST().chillBest), 300] },
];
const achQueue = [];
let achTimer = 0;
function showNextAchToast() {
  if (achTimer || !achQueue.length) return;
  const a = achQueue.shift(), el = document.createElement('div');
  el.className = 'achToast';
  el.innerHTML = '<small>Achievement unlocked</small><b></b><span></span>';
  el.querySelector('b').textContent = a.name; el.querySelector('span').textContent = a.desc;
  $('achToasts').appendChild(el);
  Snd.sfx.perfect();
  achTimer = setTimeout(() => { el.remove(); achTimer = 0; showNextAchToast(); }, 3800);
}
let achChecking = false;
function checkAchievements() {
  if (achChecking) return;
  achChecking = true;
  ST().maxMoney = Math.max(ST().maxMoney, S.money);
  let fresh = 0;
  ACH.forEach((a) => {
    if (!S.ach[a.id] && a.test()) { S.ach[a.id] = 1; achQueue.push(a); fresh++; }
  });
  if (fresh) { save(); showNextAchToast(); if (typeof refreshAchButton === 'function') refreshAchButton(); }
  achChecking = false;
}
// Counters updated as things happen.
function trackCatch(sp, f) {
  const st = ST();
  st.caught++;
  if (f.perfect) st.perfect++;
  st.bestStreak = Math.max(st.bestStreak, G.streak);
  if (sp.rarity === 'rare') st.rare++;
  if (sp.rarity === 'legendary') st.legendary++;
  st.biggest = Math.max(st.biggest, f.cm);
  st.seen[sp.id] = (st.seen[sp.id] || 0) + 1;
}
function trackRound() {
  const st = ST();
  st.rounds[G.slot]++;
  st.bestRound[G.slot] = Math.max(st.bestRound[G.slot], G.caught.length);
  if (G.caught.length >= 10 && G.misses === 0) st.flawless++;
  if (G.chill) st.chillBest = Math.max(st.chillBest, G.elapsed);
}

// Lucky bait: the next fish rolled is rare or legendary. Returns a fish from the list, or null if not armed.
function takeLucky(list) {
  if (!G.lucky) return null;
  G.lucky = false;
  refreshPowerups();
  const pool = list.filter((f) => f.rarity === 'rare' || f.rarity === 'legendary');
  let r = Math.random() * pool.reduce((a, f) => a + RARITY[f.rarity].weight, 0);
  for (const f of pool) { r -= RARITY[f.rarity].weight; if (r <= 0) return f; }
  return pool[0];
}

/* ============================== SOUND (generated, no files) ============================== */
const Snd = (function () {
  let ctx = null, master = null, noiseBuf = null, muted = false;
  try { muted = localStorage.getItem('fishing-muted') === '1'; } catch (e) { /* storage unavailable */ }
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; }
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    if (!ctx || muted) return;
    const t = ctx.currentTime + (delay || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.03);
  }
  function noise(dur, vol, freq, delay) {
    if (!ctx || muted) return;
    const t = ctx.currentTime + (delay || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf;
    f.type = 'bandpass'; f.frequency.value = freq || 1500; f.Q.value = 0.7;
    g.gain.setValueAtTime(vol || 0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 0.4); s.stop(t + dur + 0.03);
  }
  const LANE = [330, 392, 440, 523];
  const sfx = {
    splash: (big) => { noise(big ? 0.4 : 0.22, big ? 0.26 : 0.12, 900); tone(220, 0.2, 'sine', big ? 0.08 : 0.04, 0, 90); },
    jump: () => tone(300, 0.22, 'sine', 0.07, 0, 720),
    catch: () => { tone(660, 0.12, 'triangle', 0.2); tone(880, 0.18, 'triangle', 0.2, 0.08); },
    perfect: () => { tone(660, 0.1, 'triangle', 0.2); tone(880, 0.1, 'triangle', 0.2, 0.07); tone(1320, 0.24, 'triangle', 0.2, 0.14); },
    miss: () => { tone(220, 0.3, 'sawtooth', 0.13, 0, 90); },
    zap: () => { tone(140, 0.25, 'sawtooth', 0.14, 0, 60); noise(0.2, 0.12, 3000); },
    thud: () => tone(130, 0.12, 'sine', 0.12, 0, 70),
    bite: () => { tone(520, 0.08, 'square', 0.09); tone(380, 0.12, 'square', 0.09, 0.07); },
    stage: () => { tone(520, 0.1, 'triangle', 0.2); tone(780, 0.16, 'triangle', 0.2, 0.08); },
    lane: (i, perfect) => { tone(LANE[i], 0.2, 'triangle', 0.22); if (perfect) tone(LANE[i] * 2, 0.14, 'sine', 0.1); },
    kick: () => tone(120, 0.14, 'sine', 0.16, 0, 45),
    hat: () => noise(0.05, 0.05, 7000),
  };
  return {
    init, sfx,
    isMuted: () => muted,
    ctx: () => ctx,
    setMuted(m) { muted = m; try { localStorage.setItem('fishing-muted', m ? '1' : '0'); } catch (e) { /* ignore */ } },
  };
})();

/* ============================== MUSIC (generated in code, no files) ============================== */
// Four tracks: a calm menu theme, and one for each time of day. The first three are slow chord loops
// (pad, bass, soft plucks, a music-box bell, a little shaker); the night track is a drifting pad with
// sparse bells and no beat of its own, because the lane game provides the beat there.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const TRACKS = {
  menu: {
    kind: 'groove', bpm: 72, play: 1.0, padVol: 0.05, bassVol: 0.1, pluckVol: 0.06, bellVol: 0.05, pluckP: 0.8, bellP: 0.3, shaker: 0, bass2: false,
    pat: [0, 2, 3, 2, 4, 3, 2, 1],
    bells: [72, 74, 76, 79, 81, 84],
    chords: [
      { bass: 36, pad: [55, 59, 64], arp: [60, 64, 67, 71, 72, 76] },      // C major 7
      { bass: 33, pad: [52, 55, 60], arp: [57, 60, 64, 67, 69, 72] },      // A minor 7
      { bass: 41, pad: [48, 52, 57], arp: [60, 65, 69, 72, 76, 77] },      // F major 7
      { bass: 43, pad: [50, 55, 59], arp: [62, 67, 71, 74, 76, 79] },      // G add 9
    ],
  },
  morning: {
    kind: 'groove', bpm: 92, play: 0.55, padVol: 0.04, bassVol: 0.09, pluckVol: 0.065, bellVol: 0.045, pluckP: 0.95, bellP: 0.35, shaker: 1, bass2: true,
    pat: [0, 1, 2, 3, 4, 3, 2, 1],
    bells: [74, 76, 79, 81, 83, 86],
    chords: [
      { bass: 43, pad: [55, 59, 62], arp: [62, 67, 71, 74, 79, 83] },      // G
      { bass: 40, pad: [52, 55, 59], arp: [64, 67, 71, 76, 79, 83] },      // E minor
      { bass: 36, pad: [52, 55, 60], arp: [64, 67, 72, 76, 79, 84] },      // C
      { bass: 38, pad: [54, 57, 62], arp: [62, 66, 69, 74, 78, 81] },      // D
    ],
  },
  afternoon: {
    kind: 'groove', bpm: 100, play: 0.5, padVol: 0.04, bassVol: 0.09, pluckVol: 0.055, bellVol: 0.04, pluckP: 0.75, bellP: 0.25, shaker: 1, bass2: true,
    pat: [0, 3, 1, 4, 2, 4, 1, 3],
    bells: [74, 78, 81, 83, 86],
    chords: [
      { bass: 38, pad: [54, 57, 62], arp: [62, 66, 69, 74, 78, 81] },      // D
      { bass: 36, pad: [52, 55, 60], arp: [60, 64, 67, 72, 76, 79] },      // C
      { bass: 43, pad: [55, 59, 62], arp: [62, 67, 71, 74, 79, 83] },      // G
      { bass: 45, pad: [52, 57, 61], arp: [57, 61, 64, 69, 73, 76] },      // A
    ],
  },
  night: {
    kind: 'ambient', chordLen: 8, play: 0.6, padVol: 0.05, bassVol: 0.09, bellVol: 0.04,
    bells: [69, 72, 74, 76, 79, 81],
    chords: [
      { bass: 45, pad: [57, 60, 64, 67] },      // A minor 9
      { bass: 41, pad: [53, 57, 60, 64] },      // F major 7
      { bass: 48, pad: [55, 60, 64, 67] },      // C
      { bass: 43, pad: [55, 59, 62, 67] },      // G
    ],
  },
};

// The sound maker: builds voices on any audio context, so the same code plays live and can be rendered offline for tests.
function makeMusic(ctx, dest) {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 3; comp.connect(dest);
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(comp);
  const nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  { const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  let nodes = 0;
  const env = (g, t, a, peak, dec) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  };
  function osc(type, f, t, dur, dst) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(dst); o.start(t); o.stop(t + dur + 0.05); nodes++; return o; }
  function pluck(dst, m, t, vol) {
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.4);
    env(g, t, 0.008, vol, 0.45); osc('triangle', mtof(m), t, 0.55, lp); lp.connect(g); g.connect(dst);
  }
  function bell(dst, m, t, vol) {
    const f = mtof(m), g = ctx.createGain(), g2 = ctx.createGain();
    env(g, t, 0.005, vol, 1.4); osc('sine', f, t, 1.5, g); g.connect(dst);
    env(g2, t, 0.005, vol * 0.35, 0.5); osc('sine', f * 2.76, t, 0.6, g2); g2.connect(dst);
  }
  function pad(dst, notes, t, dur, vol) {
    notes.forEach((m, i) => {
      const f = mtof(m), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      const a = Math.min(0.9, dur * 0.3), r = Math.min(1.2, dur * 0.4);
      lp.type = 'lowpass'; lp.frequency.value = 1100;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a);
      g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + r);
      osc('triangle', f * (i % 2 ? 1.002 : 0.998), t, dur + r, lp); osc('sine', f, t, dur + r, lp);
      lp.connect(g); g.connect(dst);
    });
  }
  function bass(dst, m, t, dur, vol) { const g = ctx.createGain(); env(g, t, 0.02, vol, dur); osc('sine', mtof(m), t, dur + 0.1, g); g.connect(dst); }
  function shaker(dst, t, vol) {
    const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = nbuf; hp.type = 'highpass'; hp.frequency.value = 6500; env(g, t, 0.002, vol, 0.05);
    s.connect(hp); hp.connect(g); g.connect(dst); s.start(t, Math.random() * 0.5); s.stop(t + 0.1); nodes++;
  }
  function createInstance(name, t0, fadeIn) {
    const def = TRACKS[name], ig = ctx.createGain();
    ig.connect(out);
    ig.gain.setValueAtTime(fadeIn ? 0.0001 : 1, t0);
    if (fadeIn) ig.gain.exponentialRampToValueAtTime(1, t0 + 1.4);
    return { name, def, ig, step: 0, nextT: t0 + 0.05, lastBell: -1, chordT: t0 + 0.05, bellT: t0 + 1.5, ci: 0 };
  }
  function schedule(inst, until) {
    const d = inst.def;
    if (d.kind === 'ambient') {
      while (inst.chordT < until) {
        const c = d.chords[inst.ci % d.chords.length];
        pad(inst.ig, c.pad, inst.chordT, d.chordLen, d.padVol); bass(inst.ig, c.bass, inst.chordT, d.chordLen * 0.8, d.bassVol);
        inst.ci++; inst.chordT += d.chordLen;
      }
      while (inst.bellT < until) {
        bell(inst.ig, d.bells[Math.floor(Math.random() * d.bells.length)], inst.bellT, d.bellVol);
        inst.bellT += 1.2 + Math.random() * 3.2;
      }
      return;
    }
    const e = 60 / d.bpm / 2;                          // one eighth note
    while (inst.nextT < until) {
      const s = inst.step, c = d.chords[Math.floor(s / 8) % d.chords.length], k = s % 8, t = inst.nextT;
      if (k === 0) { pad(inst.ig, c.pad, t, e * 8, d.padVol); bass(inst.ig, c.bass, t, e * 3.5, d.bassVol); }
      if (k === 4 && d.bass2) bass(inst.ig, c.bass, t, e * 2.5, d.bassVol * 0.7);
      if (Math.random() < d.pluckP) pluck(inst.ig, c.arp[d.pat[k] % c.arp.length], t, d.pluckVol * (k % 2 ? 0.75 : 1));
      if (k % 2 === 0 && Math.random() < d.bellP) {
        let n; do { n = d.bells[Math.floor(Math.random() * d.bells.length)]; } while (n === inst.lastBell && d.bells.length > 1);
        inst.lastBell = n; bell(inst.ig, n, t, d.bellVol);
      }
      if (d.shaker && k % 2 === 1) shaker(inst.ig, t, 0.015);
      inst.step++; inst.nextT += e;
    }
  }
  return { out, createInstance, schedule, nodeCount: () => nodes };
}

// The live player: crossfades between tracks, keeps a volume and an on/off switch (saved in the browser).
const Mus = (function () {
  let eng = null, ctx = null, cur = null, want = 'menu', playing = false, enabled = true, vol = 0.6, timer = 0, switches = 0;
  try { const s = JSON.parse(localStorage.getItem('fishing-music') || 'null'); if (s) { enabled = s.on !== false; if (typeof s.vol === 'number') vol = clamp(s.vol, 0, 1); } } catch (e) { /* storage unavailable */ }
  const level = () => (enabled ? vol * 1.1 * (playing ? TRACKS[want].play : 1) : 0);
  const persist = () => { try { localStorage.setItem('fishing-music', JSON.stringify({ on: enabled, vol })); } catch (e) { /* ignore */ } };
  function applyLevel() { if (eng) eng.out.gain.setTargetAtTime(level(), ctx.currentTime, 0.2); }
  function ensure() {
    Snd.init(); ctx = Snd.ctx();
    if (!ctx) return false;
    if (!eng) { eng = makeMusic(ctx, ctx.destination); eng.out.gain.value = level(); timer = setInterval(tick, 100); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function tick() {
    if (!eng || !enabled || !cur || ctx.state !== 'running') return;
    // after a pause (music switched off for a while, or a throttled background tab) skip what was missed instead of playing it all at once
    const now = ctx.currentTime, lag = cur.def.kind === 'ambient' ? Math.min(cur.chordT, cur.bellT) : cur.nextT;
    if (lag < now - 0.15) { cur.nextT = Math.max(cur.nextT, now + 0.05); cur.chordT = Math.max(cur.chordT, now + 0.05); cur.bellT = Math.max(cur.bellT, now + 0.5); }
    eng.schedule(cur, now + 1.0);
  }
  function switchTo(name) {
    if (!eng || (cur && cur.name === name)) return;
    const now = ctx.currentTime;
    if (cur) {
      const old = cur;
      old.ig.gain.cancelScheduledValues(now); old.ig.gain.setValueAtTime(Math.max(old.ig.gain.value, 0.0001), now);
      old.ig.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      setTimeout(() => { try { old.ig.disconnect(); } catch (e) { /* already gone */ } }, 1800);
    }
    cur = eng.createInstance(name, now + 0.05, !!cur);
    switches++;
  }
  return {
    resume() { if (!enabled || !ensure()) return; if (!cur) switchTo(want); applyLevel(); },
    set(name) { want = name; if (eng && enabled) switchTo(name); applyLevel(); },
    setPlaying(b) { playing = b; applyLevel(); },
    setEnabled(b) { enabled = b; persist(); if (b) this.resume(); else applyLevel(); },
    setVolume(v) { vol = clamp(v, 0, 1); persist(); applyLevel(); },
    isEnabled: () => enabled, getVolume: () => vol,
    stats: () => ({ track: cur && cur.name, want, switches, nodes: eng ? eng.nodeCount() : 0, level: eng ? eng.out.gain.value : 0, ctx: ctx && ctx.state }),
  };
})();

function rollFish(slotName) {
  const list = FISH.filter((f) => f.slot === slotName);
  const lucky = takeLucky(list);
  if (lucky) return lucky;
  let r = Math.random() * list.reduce((a, f) => a + RARITY[f.rarity].weight, 0);
  for (const f of list) { r -= RARITY[f.rarity].weight; if (r <= 0) return f; }
  return list[0];
}

/* ---- junk and hazards (morning): look like fish, but catching them is a miss ---- */
const JUNK = [
  { id: 'junk_boot', name: 'Old boot', junk: true, kind: 'boot', rarity: 'junk' },
  { id: 'junk_can', name: 'Tin can', junk: true, kind: 'can', rarity: 'junk' },
  { id: 'junk_jelly', name: 'Jellyfish', junk: true, kind: 'jelly', rarity: 'junk' },
];
function buildJunk(sp) {
  const g = new T.Group();
  let bell = null;
  if (sp.kind === 'boot') {
    const leather = mat('#7A5230'), sole = mat('#3A2A1C');
    g.add(mesh(new T.BoxGeometry(0.62, 0.1, 0.26), sole, 0.05, -0.2, 0));
    g.add(mesh(new T.CylinderGeometry(0.15, 0.17, 0.44, 10), leather, -0.12, 0.03, 0));
    const toe = mesh(ico(0.17, 1), leather, 0.2, -0.1, 0);
    toe.scale.set(1.35, 0.8, 0.95);
    g.add(toe);
  } else if (sp.kind === 'can') {
    g.add(mesh(new T.CylinderGeometry(0.15, 0.15, 0.34, 12), mat('#C5CED8'), 0, 0, 0));
    g.add(mesh(new T.CylinderGeometry(0.158, 0.158, 0.13, 12), mat('#D9503A'), 0, 0, 0));
    g.add(mesh(new T.CylinderGeometry(0.12, 0.12, 0.03, 12), mat('#6A7684'), 0, 0.175, 0));
  } else {
    bell = mesh(new T.SphereGeometry(0.3, 16, 9, 0, Math.PI * 2, 0, Math.PI / 2), mat('#FF9BD0', { emissive: '#FF5FB0', emissiveIntensity: 0.45, side: T.DoubleSide }), 0, 0.05, 0);
    g.add(bell);
    const tm = mat('#C27BFF', { emissive: '#9B5CFF', emissiveIntensity: 0.3 });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2, x = Math.cos(a) * 0.17, z = Math.sin(a) * 0.17;
      g.add(limb([x, 0.05, z], [x * 1.5, -0.5 - (i % 2) * 0.12, z * 1.5], 0.032, 0.012, tm, 5));
    }
    const gs = glowSprite('#FF7CD0', 1.2, 0.5); gs.position.y = 0; g.add(gs);
  }
  addOutlines(g, 1);
  return { group: g, sp, update(t) { if (bell) bell.scale.y = 1 + 0.15 * Math.sin(t * 8); } };
}

// fish are expensive to build, so rounds reuse them
const fishPool = {};
function acquireFish(sp) {
  const pool = fishPool[sp.id] || (fishPool[sp.id] = []);
  const f = pool.pop() || (sp.junk ? buildJunk(sp) : buildFish(sp));
  f.group.visible = true;
  f.group.scale.setScalar(1);
  f.group.rotation.set(0, 0, 0);
  f.group.quaternion.identity();
  scene.add(f.group);
  return f;
}
function releaseFish(f) { scene.remove(f.group); fishPool[f.sp.id].push(f); }

/* ---- feedback helpers ---- */
const _ws = new T.Vector3();
function floatText(x, y, text, cls) {
  if (window.__quiet) return;          // test mode: skip pop-up text
  const d = document.createElement('div');
  d.className = 'float ' + (cls || '');
  d.textContent = text;
  d.style.left = x + 'px'; d.style.top = y + 'px';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 1150);
}
function floatAt(v3, text, cls) {
  _ws.copy(v3).project(camera);
  floatText((_ws.x * 0.5 + 0.5) * window.innerWidth, (-_ws.y * 0.5 + 0.5) * window.innerHeight, text, cls);
}
function streakBonus() { return 1 + Math.min(G.streak, STREAK_MAX) * STREAK_STEP; }
function refreshHud() {
  $('hScore').textContent = G.score;
  $('hTime').textContent = G.chill ? fmtClock(G.elapsed) : fmtTime(G.timeLeft);
  $('hTime').classList.toggle('low', !G.chill && G.timeLeft <= 10);
  const on = G.streak >= 2;
  $('hStreakCell').classList.toggle('hidden', !on);
  if (on) { $('hStreak').textContent = G.streak; $('hStreakBonus').textContent = '+' + Math.round((streakBonus() - 1) * 100) + '%'; }
}
function catchFish(sp, mult, at, label) {
  const pts = Math.max(1, Math.round(RARITY[sp.rarity].points * (mult || 1) * SLOT_MULT[G.slot] * streakBonus() * pointsBoost(G.slot)));
  G.score += pts;
  const ratio = 0.8 + Math.random() * 0.45;               // this fish's size relative to the species average
  G.caught.push({ sp, pts, ratio, cm: Math.round(sp.len * 28 * ratio), perfect: (mult || 1) >= 1.2, slot: G.slot });
  G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
  trackCatch(sp, G.caught[G.caught.length - 1]);
  G.pulse = 1;
  if (label && /perfect/i.test(label)) Snd.sfx.perfect(); else Snd.sfx.catch();
  if (at) floatAt(at, '+' + pts + (label ? ' ' + label : ''), 'good');
  refreshHud();
  checkAchievements();
  return pts;
}
// A miss costs PENALTY seconds, unless the player just missed (grace window). It also resets the streak.
function missed(at, label) {
  G.misses++; G.streak = 0;
  Snd.sfx.miss();
  if (at) floatAt(at, label || 'Miss', 'bad');
  if (G.chill) { refreshHud(); return; }              // Chill mode: a miss costs nothing but the streak
  if (G.grace <= 0 && G.buoy) {                       // Time buoy: this miss costs no time
    G.buoy = false; G.grace = GRACE; refreshPowerups();
    floatText(window.innerWidth / 2, 130, 'Time buoy saved ' + PENALTY + 's!', 'good');
  } else if (G.grace <= 0) {
    G.timeLeft -= PENALTY;
    G.grace = GRACE;
    G.shake = 0.5;
    const fl = $('flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    const r = $('hTime').getBoundingClientRect();
    if (r.width > 0) floatText(r.left + r.width / 2, r.bottom + 16, '-' + PENALTY + 's', 'bad');
    else floatText(window.innerWidth / 2 + 70, 88, '-' + PENALTY + 's', 'bad');
  }
  refreshHud();
}
function setMsg(text, bottom) {
  const m = $('msg');
  if (!text) { m.classList.add('hidden'); return; }
  m.textContent = text; m.style.bottom = (bottom || 28) + 'px'; m.classList.remove('hidden');
}
function splashFx(x, z, scale, t) {
  splash(x, z, scale, t);
  Snd.sfx.splash(scale > 0.9);
}

/* ============================== MINI GAME 1: LEAPING FISH (morning) ============================== */
// A landing net sticks out in front of the boat. Fish leap in styles that depend on rarity:
//   common arc | uncommon skips along the water | rare zigzags mid-air | legendary leaps with no landing marker.
// Junk and jellyfish look like fish but catching them is a miss. Waves send several at once.
const WATER_Y = -0.35;
// NET_R is the drawn net, NET_HIT is how far from its center a fish still counts (a little generous).
// Hold Space or Shift to boost: BOAT_BOOST times the normal speed.
const NET_OFF = 2.75, NET_R = 1.05, NET_HIT = 1.35, NET_Y = 1.35, BOAT_MIN = -3.5, BOAT_MAX = 6.2, BOAT_VMAX = 7, BOAT_BOOST = 1.9;
const _up = new T.Vector3(0, 0, 1);

function evalHop(p, u) {
  const x = u < 0.5 ? lerp(p.xs[0], p.xs[1], u * 2) : lerp(p.xs[1], p.xs[2], (u - 0.5) * 2);
  const vx = (u < 0.5 ? p.xs[1] - p.xs[0] : p.xs[2] - p.xs[1]) * 2 / p.d;
  return { x, y: WATER_Y + 4 * p.ha * u * (1 - u), vx, vy: 4 * p.ha * (1 - 2 * u) / p.d };
}
// returns { pieces:[{d,ha,xs:[start,mid,end]}], reveal: seconds until the landing ring shows, ghost }
function buildLeapPlan(sp, x0, land) {
  // jump height: never lower than 2.7, so every fish rises well above the net, however quick the jump
  const ha = (d) => Math.max(GRAV * d * d / 8, 2.7 + Math.random() * 0.5);
  if (sp.junk) { const d = 1.35; return { pieces: [{ d, ha: ha(d), xs: [x0, (x0 + land) / 2, land] }], reveal: 0 }; }
  const T0 = RARITY[sp.rarity].leapT * (0.92 + Math.random() * 0.16);
  if (sp.rarity === 'uncommon') {          // two small skips, then the big leap
    const x1 = x0 + (land - x0) * 0.22, x2 = x0 + (land - x0) * 0.45, dF = T0 * 0.85;
    return {
      pieces: [
        { d: 0.4, ha: 0.3, xs: [x0, (x0 + x1) / 2, x1] },
        { d: 0.4, ha: 0.26, xs: [x1, (x1 + x2) / 2, x2] },
        { d: dF, ha: ha(dF), xs: [x2, (x2 + land) / 2, land] },
      ], reveal: 0.8,
    };
  }
  if (sp.rarity === 'rare') {              // flicks sideways at the top of the jump
    const dir = Math.random() < 0.5 ? -1 : 1;
    const xm = clamp(land + dir * (2.3 + Math.random() * 1.3), -1.5, 10);
    return { pieces: [{ d: T0, ha: ha(T0), xs: [x0, xm, land] }], reveal: T0 * 0.5 };
  }
  if (sp.rarity === 'legendary') return { pieces: [{ d: T0, ha: ha(T0), xs: [x0, (x0 + land) / 2, land] }], reveal: Infinity, ghost: true };
  return { pieces: [{ d: T0, ha: ha(T0), xs: [x0, (x0 + land) / 2, land] }], reveal: 0 };
}

function MorningGame() {
  const fl = [], queue = [];
  const keys = { l: false, r: false };
  const ringGeo = new T.RingGeometry(0.86, 1, 32), discGeo = new T.CircleGeometry(1, 20);
  const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3(), ndc = new T.Vector2(), v = new T.Vector3();
  let vel = 0, targetX = 0, pointerOn = false, elapsed = 0, now = 0, nextEvent = 0.8, netG = null, boost = false, wakeT = 0;

  function buildNet() {
    const g = new T.Group();
    const rim = mat(cosNetColor()), wood = mat('#8A5A33');
    const rr = NET_R * (1 + 0.08 * S.gear.net);              // the net grows with the Wider net upgrade
    const ring = mesh(new T.TorusGeometry(rr, 0.07, 8, 28), rim, 0, 0, 0);
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
    const bagGeo = new T.SphereGeometry(rr, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    const bag = new T.Mesh(bagGeo, new T.MeshBasicMaterial({ color: '#EAF6FF', transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false }));
    const web = new T.Mesh(bagGeo, new T.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.55 }));
    bag.scale.y = web.scale.y = 0.75;
    g.add(bag, web);
    g.add(limb([-NET_OFF + 0.25, -0.3, 0.2], [-rr + 0.05, 0, 0], 0.07, 0.055, wood));   // handle from the fisherman's hands
    addOutlines(g, 1);
    scene.add(g);
    return g;
  }
  function pickX0() {
    for (let i = 0; i < 14; i++) { const x = -4.3 + Math.random() * 13.8; if (Math.abs(x - boat.position.x) > 2.7) return x; }
    return -4.3;
  }
  function launch(sp, land, delay) { queue.push({ at: elapsed + delay, sp, land }); }
  function doLaunch(q) {
    const sp = q.sp, x0 = pickX0(), z = (Math.random() - 0.5) * 0.4;
    const plan = buildLeapPlan(sp, x0, q.land);
    const thing = acquireFish(sp);
    thing.group.scale.setScalar(sp.junk ? 1.25 : 1.15);
    const color = sp.junk ? '#FF6A6A' : RARITY[sp.rarity].color;
    const ring = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    scene.add(ring);
    let shadow = null;
    if (plan.ghost) {
      shadow = new T.Mesh(discGeo, new T.MeshBasicMaterial({ color: '#0B1030', transparent: true, opacity: 0, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.scale.set(0.5, 0.5, 1);
      scene.add(shadow);
    }
    fl.push({ sp, thing, ring, shadow, plan, z, land: q.land, tAll: 0, pi: 0, tp: 0, state: 'air', prevY: WATER_Y, from: new T.Vector3(), t: 0 });
    splashFx(x0, z, 0.7, now);
    Snd.sfx.jump();
  }
  function drop(f) {
    releaseFish(f.thing);
    scene.remove(f.ring); f.ring.material.dispose();
    if (f.shadow) { scene.remove(f.shadow); f.shadow.material.dispose(); }
  }
  function gap() { return (1.5 + Math.random() * 1.3) * Math.max(0.65, 1 - elapsed / 220); }
  function spawnEvent() {
    const junkP = 0.14 + Math.min(0.1, elapsed / 600);
    const anyThing = () => (!G.lucky && Math.random() < junkP ? JUNK[Math.floor(Math.random() * JUNK.length)] : rollFish('morning'));
    const waveThing = () => (Math.random() < 0.08 ? JUNK[Math.floor(Math.random() * JUNK.length)] : rollFish('morning'));
    const L = () => 0.2 + Math.random() * 8.4;
    if (elapsed > 10 && Math.random() < 0.3) {                 // a wave
      const kind = Math.floor(Math.random() * 3);
      if (kind === 0) {                                       // sweep across the water
        const dir = Math.random() < 0.5 ? 1 : -1, start = dir > 0 ? 0.6 + Math.random() * 2.5 : 8.2 - Math.random() * 2.5;
        for (let i = 0; i < 3; i++) launch(waveThing(), clamp(start + dir * i * 1.7, 0.2, 8.8), i * 0.5);
      } else if (kind === 1) {                                // a pair, apart
        const a = L(), b = clamp(a + (a > 4.3 ? -1 : 1) * 2.6, 0.2, 8.8);
        launch(waveThing(), a, 0); launch(waveThing(), b, 0.55);
      } else {                                                // a tight burst
        const c = 1.4 + Math.random() * 6.2;
        for (let i = 0; i < 4; i++) launch(waveThing(), clamp(c + (Math.random() - 0.5) * 2.4, 0.2, 8.8), i * 0.3);
      }
      nextEvent = gap() + 1.3;
    } else { launch(anyThing(), L(), 0); nextEvent = gap(); }
  }
  function moveTo(cx, cy) {
    ndc.set(cx / window.innerWidth * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) { targetX = clamp(hit.x - NET_OFF, BOAT_MIN, BOAT_MAX); pointerOn = true; }
  }
  return {
    name: 'morning',
    fl,                                                        // exposed for tests
    setTarget(x) { targetX = clamp(x - NET_OFF, BOAT_MIN, BOAT_MAX); pointerOn = true; },
    netX() { return netG ? netG.position.x : 0; },             // exposed for tests
    init() {
      targetX = boat.position.x; G.hideBobber = true;
      netG = buildNet();
      setMsg('Catch fish in the net. Hold Space or Shift to boost. Let junk splash!', 28);
      setTimeout(() => G.mg && G.mg.name === 'morning' && setMsg(''), 4200);
    },
    key(e, down) {
      if (e.key === ' ' || e.key === 'Shift') { boost = down; if (e.key === ' ') e.preventDefault(); return; }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.l = down;
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.r = down;
      else return;
      if (down) pointerOn = false;
      e.preventDefault();
    },
    pointer(e, type) { if (type === 'down' || e.pointerType === 'mouse' || e.buttons) moveTo(e.clientX, e.clientY); },
    update(dt, t) {
      now = t; elapsed += dt;
      // boat (and net) with a little momentum
      const bx = boat.position.x;
      let desired = 0;
      const vmax = BOAT_VMAX * (boost ? BOAT_BOOST : 1);
      if (keys.l || keys.r) desired = ((keys.r ? 1 : 0) - (keys.l ? 1 : 0)) * vmax;
      else if (pointerOn) desired = clamp((targetX - bx) * 3.2 * (boost ? 1.7 : 1), -vmax, vmax);
      vel += (desired - vel) * (1 - Math.exp(-(boost ? 6.5 : 4.5) * dt));
      if (boost && Math.abs(vel) > 5 && (wakeT -= dt) <= 0) { wakeT = 0.14; splash(bx - Math.sign(vel) * 1.9, 0.2, 0.3, t); }   // wake
      let nx = bx + vel * dt;
      if (nx < BOAT_MIN) { nx = BOAT_MIN; vel = 0; } else if (nx > BOAT_MAX) { nx = BOAT_MAX; vel = 0; }
      G.boatVx = vel;
      boat.position.x = nx;
      netG.position.set(nx + NET_OFF, NET_Y + (boat.position.y + 0.12) * 0.6, 0);
      netG.rotation.z = -vel * 0.012;
      const netY = netG.position.y, netX = netG.position.x;

      nextEvent -= dt;
      if (nextEvent <= 0) spawnEvent();
      for (let i = queue.length - 1; i >= 0; i--) if (queue[i].at <= elapsed) { doLaunch(queue[i]); queue.splice(i, 1); }

      for (let i = fl.length - 1; i >= 0; i--) {
        const f = fl[i], pieces = f.plan.pieces;
        if (f.state === 'air') {
          f.tAll += dt; f.tp += dt;
          let piece = pieces[f.pi];
          while (f.tp >= piece.d && f.pi < pieces.length - 1) {          // finished a skip
            f.tp -= piece.d;
            splashFx(piece.xs[2], f.z, 0.4, t);
            f.pi++; piece = pieces[f.pi];
          }
          const last = f.pi === pieces.length - 1, u = Math.min(1, f.tp / piece.d), s = evalHop(piece, u);
          f.thing.group.position.set(s.x, s.y, f.z);
          if (f.sp.junk) { if (f.sp.kind !== 'jelly') f.thing.group.quaternion.setFromAxisAngle(_up, f.tAll * 6); }
          else { v.set(s.vx, s.vy, 0).normalize(); f.thing.group.quaternion.setFromUnitVectors(_fwd, v); }
          f.thing.update(t, 2.4);

          // landing marker
          if (f.tAll >= f.plan.reveal) {
            f.ring.position.set(f.land, waveH(f.land, f.z, t) + 0.06, f.z);
            f.ring.scale.setScalar(0.55 + 0.1 * Math.sin(t * 9));
            f.ring.material.opacity = Math.min(0.85, f.ring.material.opacity + dt * 4);
          }
          if (f.shadow && last) {
            const left = piece.d - f.tp;
            if (left < 0.5) {
              f.shadow.position.set(f.land, waveH(f.land, f.z, t) + 0.05, f.z);
              const k = 1 - left / 0.5;
              f.shadow.scale.set(0.2 + 0.45 * k, 0.2 + 0.45 * k, 1);
              f.shadow.material.opacity = 0.4 * k;
            }
          }
          // into the net?
          if (last && u > 0.5 && f.prevY > netY && s.y <= netY && Math.abs(s.x - netX) <= (NET_HIT + 0.2 * S.gear.net) * (G.tide > 0 ? 1.5 : 1)) {
            f.state = 'caught'; f.t = 0; f.from.set(s.x, netY, f.z);
            f.ring.visible = false; if (f.shadow) f.shadow.visible = false;
            const at = new T.Vector3(s.x, netY + 0.7, f.z);
            if (f.sp.junk) {
              missed(at, f.sp.kind === 'jelly' ? 'Stung!' : 'Junk!');
              Snd.sfx.zap();
            } else {
              const perfect = Math.abs(s.x - netX) <= 0.4;
              catchFish(f.sp, perfect ? 1.25 : 1, at, perfect ? 'Perfect!' : '');
            }
          } else if (last && u >= 1) {                                      // hit the water
            splashFx(s.x, f.z, f.sp.junk ? 0.9 : 1.1, t);
            if (!f.sp.junk) missed(new T.Vector3(s.x, 0.8, f.z));
            else { S.stats.junkAvoided++; checkAchievements(); }
            drop(f); fl.splice(i, 1);
            continue;
          }
          f.prevY = s.y;
        } else {
          f.t += dt / 0.3;
          const u = Math.min(1, f.t);
          v.set(netX, netY - 0.35, 0);
          f.thing.group.position.lerpVectors(f.from, v, u);
          f.thing.group.scale.setScalar((f.sp.junk ? 1.25 : 1.15) * (1 - 0.7 * u));
          if (f.t >= 1) { drop(f); fl.splice(i, 1); }
        }
      }
    },
    cleanup() {
      fl.forEach(drop); fl.length = 0; queue.length = 0;
      if (netG) { scene.remove(netG); netG = null; }
      G.hideBobber = false; G.boatVx = 0; setMsg('');
    },
  };
}

/* ============================== MINI GAME 2: SPINNING REEL (afternoon) ============================== */
// Every fish has its own needle pattern. Bigger fish need several hits in a row, each with its own pattern.
//   steady: constant sweep | pendulum: slows at the edges, fast in the middle | twitch: bursts and crawls
//   dash: sudden reversals | stopgo: freezes, then lunges | swell: the green zone breathes
const REEL_PLAN = {
  silver_sardine: ['steady'],
  yellow_tang: ['pendulum'],
  orange_clown: ['twitch'],
  striped_bass: ['steady'],
  puffer: ['swell'],
  spear_marlin: ['dash'],
  parrot_fish: ['stopgo', 'steady'],
  solar_tuna: ['pendulum', 'stopgo', 'dash'],
};

function drawDial(c, p, zoneC, zoneW, goldW, stage, total) {
  const W = 320, cx = 160, cy = 168, R = 126, th = 44;
  c.clearRect(0, 0, W, 190);
  const ang = (q) => Math.PI + q * Math.PI;
  const arc = (q0, q1, color, w) => { c.beginPath(); c.arc(cx, cy, R, ang(q0), ang(q1)); c.lineWidth = w; c.strokeStyle = color; c.lineCap = 'butt'; c.stroke(); };
  const edge = (q) => { c.beginPath(); c.moveTo(cx + Math.cos(ang(q)) * (R - th / 2 - 5), cy + Math.sin(ang(q)) * (R - th / 2 - 5)); c.lineTo(cx + Math.cos(ang(q)) * (R + th / 2 + 5), cy + Math.sin(ang(q)) * (R + th / 2 + 5)); c.lineWidth = 5; c.strokeStyle = '#1B1F4B'; c.stroke(); };
  arc(0, 1, '#1B1F4B', th + 10);
  arc(0, 1, '#E2505A', th);
  const z0 = zoneC - zoneW / 2, z1 = zoneC + zoneW / 2;
  arc(z0, z1, '#4FD36B', th);
  arc(zoneC - goldW / 2, zoneC + goldW / 2, '#FFD14A', th);
  edge(0); edge(1); edge(z0); edge(z1);
  const a = ang(p), len = R + th / 2 + 8;
  c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); c.lineWidth = 11; c.strokeStyle = '#1B1F4B'; c.stroke();
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); c.lineWidth = 6; c.strokeStyle = '#ffffff'; c.stroke();
  c.beginPath(); c.arc(cx, cy, 22, 0, Math.PI * 2); c.fillStyle = '#C9CFE0'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#1B1F4B'; c.stroke();
  c.beginPath(); c.arc(cx, cy, 8, 0, Math.PI * 2); c.fillStyle = '#1B1F4B'; c.fill();
  if (total > 1) {                                    // progress pips for multi-hit fish
    for (let i = 0; i < total; i++) {
      const px = cx + (i - (total - 1) / 2) * 30, py = 118;
      c.beginPath(); c.arc(px, py, 10, 0, Math.PI * 2);
      c.fillStyle = i < stage ? '#FFD14A' : 'rgba(255,255,255,0.18)'; c.fill();
      c.lineWidth = 4; c.strokeStyle = '#1B1F4B'; c.stroke();
    }
  }
}

function ReelGame() {
  let phase = 'wait', timer = 1.0 + Math.random() * 0.9, coolT = 0, biteT = 0, anim = null;
  let sp = null, cfg = null, fish = null, plan = null, stage = 0, total = 1, goldHits = 0;
  let p = 0.5, dir = 1, ph = 0, mul = 1, flipT = 0.4, twT = 0.4, fast = false, moving = true, stT = 0.5;
  let zoneC = 0.5, zone0 = 0.3, zoneW = 0.3, goldW = 0.1, stageT = 0, swell = 0, crossed = false;
  const READY = 0.3, STAGE_LIMIT = 3.1;     // a short pause to read the dial, then the time allowed per hit
  const dial = $('dial'), dc = dial.getContext('2d');
  const target = new T.Vector3(), d = new T.Vector3();

  function startStage() {
    zone0 = cfg.zone / 180 * Math.pow(0.9, stage) * (1 + 0.1 * S.gear.reel);     // Steady reel upgrade widens the zone
    zoneW = zone0; goldW = zoneW * 0.34;
    zoneC = zoneW / 2 + 0.05 + Math.random() * (1 - zoneW - 0.1);
    // the needle always starts a little way off, already heading toward the green zone
    const side = Math.random() < 0.5 ? -1 : 1;
    p = clamp(zoneC - side * (0.3 + Math.random() * 0.3), 0, 1); dir = side;
    ph = dir > 0 ? Math.acos(1 - 2 * p) : 2 * Math.PI - Math.acos(1 - 2 * p);      // same start for the pendulum pattern
    mul = 1; flipT = 0.4; twT = 0.4; fast = false; moving = true; stT = 0.5; stageT = 0; swell = Math.random() * 6; crossed = false;
  }
  function startBite() {
    sp = rollFish('afternoon'); cfg = RARITY[sp.rarity];
    plan = REEL_PLAN[sp.id] || ['steady']; total = plan.length; stage = 0; goldHits = 0;
    fish = acquireFish(sp); fish.group.scale.setScalar(1.15);
    startStage();
    biteT = 0; phase = 'bite';
    dial.classList.remove('hidden');
    Snd.sfx.bite();
    setMsg('Bite! ' + sp.name + (total > 1 ? ' (' + total + ' hits)' : ''), 232);
  }
  function resolve(ok) {
    phase = 'cool'; coolT = 0;
    dial.classList.add('hidden');
    anim = { ok, t: 0, from: fish.group.position.clone() };
    const at = bobber.position.clone(); at.y += 0.9;
    if (ok) {
      const perfect = goldHits === total;
      catchFish(sp, 1 + 0.5 * goldHits / total, at, perfect ? 'Perfect!' : '');
      setMsg(perfect ? 'Perfect!' : 'Got it!', 232);
    } else {
      missed(at, stageT >= STAGE_LIMIT ? 'Too slow' : 'Missed');
      setMsg('It got away', 232);
    }
  }
  function stepNeedle(dt) {
    const pat = plan[stage], base = cfg.speed * (1 + 0.12 * stage) / 180 * (G.tide > 0 ? 0.6 : 1);   // arc fractions per second
    const reflect = () => { if (p > 1) { p = 1; dir = -1; } else if (p < 0) { p = 0; dir = 1; } };
    // guarantee: if the needle has not yet been through the green zone, stop the random tricks and head straight for it
    if (!crossed && stageT > 0.9 && pat !== 'pendulum') { dir = zoneC > p ? 1 : -1; moving = true; stT = 0.3; flipT = 0.3; twT = 0.3; }
    if (pat === 'pendulum') { ph += Math.PI * base * dt; p = 0.5 - 0.5 * Math.cos(ph); return; }
    if (pat === 'twitch') { twT -= dt; if (twT <= 0) { fast = !fast; twT = 0.4 + Math.random() * 0.2; } p += dir * base * (fast ? 1.9 : 0.45) * dt; reflect(); return; }
    if (pat === 'dash') { flipT -= dt; if (flipT <= 0) { if (Math.random() < 0.55) dir = -dir; mul = 0.7 + Math.random() * 0.8; flipT = 0.3 + Math.random() * 0.5; } p += dir * base * mul * dt; reflect(); return; }
    if (pat === 'stopgo') { stT -= dt; if (stT <= 0) { moving = !moving; stT = moving ? 0.45 + Math.random() * 0.35 : 0.3 + Math.random() * 0.35; if (moving && Math.random() < 0.5) dir = -dir; } if (moving) p += dir * base * 1.6 * dt; reflect(); return; }
    p += dir * base * dt; reflect();                       // steady and swell
  }
  return {
    name: 'afternoon',
    state() { return { phase, p, zoneC, zoneW, goldW, stage, total, pat: plan && plan[stage], sp: sp && sp.id, crossed, stageT }; },   // exposed for tests
    init() { setMsg('Wait for a bite...', 232); },
    key(e, down) { if (e.key === ' ' && down && !e.repeat) { e.preventDefault(); this.press(); } },
    pointer(e, type) { if (type === 'down') this.press(); },
    press() {
      if (phase !== 'bite') return;
      const dist = Math.abs(p - zoneC);
      if (dist > zoneW / 2) { resolve(false); return; }
      if (dist <= goldW / 2) goldHits++;
      stage++;
      if (stage >= total) { resolve(true); return; }
      Snd.sfx.stage();
      splashFx(BOBBER_POS.x, BOBBER_POS.y, 0.7, tNowRef);
      setMsg('Hit ' + stage + ' of ' + total + '!', 232);
      startStage();
    },
    update(dt, t) {
      tNowRef = t;
      if (phase === 'wait') {
        timer -= dt;
        G.bobDip = timer < 0.7 ? 0.07 * Math.abs(Math.sin(t * 22)) : 0.015 * Math.sin(t * 5);
        if (timer <= 0) startBite();
      } else if (phase === 'bite') {
        biteT += dt; stageT += dt;
        G.bobDip = 0.24 + 0.05 * Math.sin(t * 30);
        if (stageT >= READY) stepNeedle(dt);
        swell += dt;
        zoneW = (plan[stage] === 'swell' ? zone0 * (1 + 0.38 * Math.sin(swell * 3.2)) : zone0) * (G.tide > 0 ? 1.3 : 1);
        goldW = zoneW * 0.34;
        zoneC = clamp(zoneC, zoneW / 2 + 0.02, 1 - zoneW / 2 - 0.02);
        if (Math.abs(p - zoneC) <= zoneW / 2) crossed = true;
        drawDial(dc, p, zoneC, zoneW, goldW, stage, total);
        // the fish circles the bobber underwater, faster as the fight goes on
        const r = 0.9 + Math.max(0, 2.1 * (1 - biteT / 0.5)), an = biteT * (3.6 + stage * 1.4);
        fish.group.position.set(BOBBER_POS.x + Math.cos(an) * r, -0.55, BOBBER_POS.y + Math.sin(an) * r * 0.8);
        fish.group.rotation.y = -Math.atan2(Math.cos(an) * 0.8, -Math.sin(an));
        fish.update(t, 1.6 + stage);
        if (stageT >= STAGE_LIMIT) resolve(false);
      } else {
        coolT += dt;
        G.bobDip *= 0.9;
        if (anim) {
          anim.t += dt / (anim.ok ? 0.75 : 0.6);
          const u = Math.min(1, anim.t);
          if (anim.ok) {
            target.set(boat.position.x + 1.35, boat.position.y + 1.0, 0);
            fish.group.position.lerpVectors(anim.from, target, u);
            fish.group.position.y += 2.4 * 4 * u * (1 - u);
            d.copy(target).sub(anim.from); d.y += 2.4 * 4 * (1 - 2 * u);
            fish.group.quaternion.setFromUnitVectors(_fwd, d.normalize());
            fish.group.scale.setScalar(1.15 * (1 - 0.5 * u * u));
          } else {
            fish.group.position.set(anim.from.x + u * 8, anim.from.y - u * 0.4, anim.from.z);
            fish.group.rotation.set(0, 0, 0);
          }
          fish.update(t, 3);
          if (anim.t >= 1) { releaseFish(fish); fish = null; anim = null; }
        }
        if (coolT > 0.9 && !anim) { phase = 'wait'; timer = 0.9 + Math.random() * 1.2; setMsg('Wait for a bite...', 232); }
      }
    },
    cleanup() {
      if (fish) { releaseFish(fish); fish = null; }
      dial.classList.add('hidden'); G.bobDip = 0; setMsg('');
    },
  };
}
let tNowRef = 0;

/* ============================== MINI GAME 3: GLOWING LANES (night) ============================== */
// Each fish is a short phrase of notes. Hit them for accuracy; if the phrase ends above the fish's
// threshold you catch it, otherwise it escapes (the only thing that costs time). Jellyfish are decoys.
//   e : offset in eighth notes   l : lane, or [lanes] for a chord   h : hold length in eighths   d : decoy
const PHRASES = {
  moon_minnow:    [{ e: 0, l: 1 }, { e: 2, l: 2 }, { e: 4, l: 1 }],
  shadow_catfish: [{ e: 0, l: 1 }, { e: 3, l: 1 }, { e: 6, l: 2 }, { e: 9, l: 2 }],
  glow_tetra:     [{ e: 0, l: 0 }, { e: 1, l: 1 }, { e: 2, l: 2 }, { e: 3, l: 3 }],
  lantern_smelt:  [{ e: 0, l: 0 }, { e: 1, l: 3 }, { e: 2, l: 0 }, { e: 3, l: 3 }, { e: 4, l: 1 }],
  star_angler:    [{ e: 0, l: 2, d: true }, { e: 2, l: 1 }, { e: 3, l: 1 }, { e: 5, l: [0, 3] }, { e: 7, l: 2 }],
  ghost_pike:     [{ e: 0, l: 0 }, { e: 1, l: 1 }, { e: 2, l: 2 }, { e: 3, l: 3 }, { e: 4, l: 3 }, { e: 5, l: 2 }, { e: 6, l: 1 }, { e: 7, l: 0 }],
  opal_moonfish:  [{ e: 0, l: 1, h: 5 }, { e: 1, l: 3 }, { e: 3, l: 3 }, { e: 5, l: [0, 2] }, { e: 6, l: 3, h: 3 }, { e: 8, l: 0 }],
  aurora_eel:     [{ e: 0, l: 0 }, { e: 1, l: 1 }, { e: 2, l: 2 }, { e: 3, l: 3 }, { e: 4, l: [1, 2] }, { e: 5, l: 0 }, { e: 6, l: 3 }, { e: 7, l: [0, 3] },
                   { e: 8, l: 1, h: 3 }, { e: 9, l: 3 }, { e: 10, l: 2 }, { e: 11, l: 3, h: 2 }, { e: 12, l: [0, 1] }, { e: 13, l: 2 }],
};
const THRESHOLD = { common: 0.5, uncommon: 0.62, rare: 0.75, legendary: 0.86 };   // accuracy needed to catch the fish
// Tempo ramp: the beat starts at BPM_START and speeds up to BPM_END over RAMP_SECONDS, in steps of BPM_STEP.
// The tempo only changes at the start of a phrase, so every note stays on the beat.
const BPM_START = 96, BPM_END = 120, RAMP_SECONDS = 120, BPM_STEP = 4;
const bpmAt = (t) => Math.round((BPM_START + (BPM_END - BPM_START) * Math.min(1, t / RAMP_SECONDS)) / BPM_STEP) * BPM_STEP;

function LaneGame() {
  const cv = $('lanes'), c = cv.getContext('2d');
  const W = 360, H = 500, HEAD = 58, LW = 82, GAP = 6, PAD = 13, HIT_Y = 142, APPROACH = 1.7;
  let PERFECT = 0.08, GOOD = 0.16;       // hit windows in seconds; the lantern upgrade and Slow tide widen them
  const COLORS = ['#6FE3D0', '#FF8FD0', '#FFC46B', '#9FB4FF'];
  // arrow keys or D F J K (lowercase names, so Shift or Caps Lock do not matter)
  const KEYS = { arrowleft: 0, arrowup: 1, arrowdown: 2, arrowright: 3, d: 0, f: 1, j: 2, k: 3 };
  const KEY_LABELS = ['D', 'F', 'J', 'K'];
  const speed = (H - HIT_Y) / APPROACH, B0 = 0.5;
  // The beat grid is a series of tempo segments: ticks fall at t0 + n * eighth. segNext is a tempo change waiting for its phrase.
  let seg = { t0: B0, eighth: 60 / BPM_START / 2, bpm: BPM_START }, segNext = null;
  const ticks = [];       // recent beat times, exposed for tests
  const phrases = [], popups = [], flash = [0, 0, 0, 0], holds = [null, null, null, null];
  let sTime = 0, plannedEnd = 0, tickT = B0, tickN = 0, ptrLane = -1;
  const laneX = (i) => PAD + i * (LW + GAP);

  function rollNight() {
    const list = FISH.filter((f) => f.slot === 'night');
    const lucky = takeLucky(list);
    if (lucky) return lucky;
    const boost = 1 + Math.min(0.8, sTime / 150);                 // rarer fish show up as the round goes on
    const wt = (f) => RARITY[f.rarity].weight * (f.rarity === 'rare' || f.rarity === 'legendary' ? boost : 1);
    let r = Math.random() * list.reduce((a, f) => a + wt(f), 0);
    for (const f of list) { r -= wt(f); if (r <= 0) return f; }
    return list[0];
  }
  function buildPhrase(sp, base, eighth) {          // eighth = length of one eighth note at this phrase's tempo
    const def = PHRASES[sp.id], mir = Math.random() < 0.5, notes = [], decoys = [];
    let maxE = 0;
    def.forEach((n) => {
      maxE = Math.max(maxE, n.e + (n.h || 0));
      (Array.isArray(n.l) ? n.l : [n.l]).forEach((l) => {
        const lane = mir ? 3 - l : l;
        if (n.d) decoys.push({ lane, time: base + n.e * eighth, hit: false });
        else notes.push({ lane, time: base + n.e * eighth, hold: (n.h || 0) * eighth, state: 'pending', w: 0 });
      });
    });
    // random decoys between the notes, more of them later in the round
    const decoyP = sTime < 15 ? 0 : { common: 0.3, uncommon: 0.5, rare: 0.6, legendary: 0.6 }[sp.rarity];
    for (let k = 0; k < (sTime > 70 && sp.rarity !== 'common' ? 2 : 1); k++) {
      if (Math.random() >= decoyP) continue;
      for (let tries = 0; tries < 12; tries++) {
        const e = 1 + Math.floor(Math.random() * Math.max(1, maxE - 1)), lane = Math.floor(Math.random() * 4);
        const t = base + e * eighth;
        if (notes.some((n) => Math.abs(n.time - t) < eighth * 1.2 && n.lane === lane) || notes.some((n) => Math.abs(n.time - t) < eighth * 0.6)) continue;
        decoys.push({ lane, time: t, hit: false });
        break;
      }
    }
    const end = Math.max.apply(null, notes.map((n) => n.time + n.hold)) + GOOD;
    return { sp, notes, decoys, N: notes.length, sum: 0, thr: THRESHOLD[sp.rarity], base, end, resolved: false, fade: 0 };
  }
  function spawnPhrase() {
    const sp = rollNight();
    const gapBeats = Math.max(1.5, 2.6 - sTime / 110);
    let grid = segNext || seg;                                       // the grid this phrase will sit on
    const minBase = Math.max(plannedEnd + gapBeats * grid.eighth * 2, sTime + APPROACH + 0.25);
    const spbG = grid.eighth * 2;
    const base = grid.t0 + Math.ceil((minBase - grid.t0) / spbG - 1e-9) * spbG;       // snapped to a beat
    const want = bpmAt(sTime);
    if (!segNext && want !== seg.bpm) {                              // speed up: the new tempo starts exactly where this phrase does
      segNext = { t0: base, eighth: 60 / want / 2, bpm: want };
      grid = segNext;
    }
    const ph = buildPhrase(sp, base, grid.eighth);
    phrases.push(ph);
    plannedEnd = ph.end;
  }
  function popup(lane, text, color) { popups.push({ lane, text, color, age: 0 }); }
  function currentPhrase() { return phrases.find((p) => !p.resolved && sTime >= p.base - 0.6 && sTime <= p.end + 0.3) || null; }
  function press(lane) {
    flash[lane] = 0.18;
    let best = null, bd = 9, bp = null;
    for (const ph of phrases) {
      if (ph.resolved) continue;
      for (const n of ph.notes) {
        if (n.lane !== lane || n.state !== 'pending') continue;
        const dd = Math.abs(n.time - sTime);
        if (dd <= GOOD && dd < bd) { best = n; bd = dd; bp = ph; }
      }
    }
    if (best) {
      const perfect = bd <= PERFECT;
      best.w = perfect ? 1 : 0.75;
      if (best.hold > 0) { best.state = 'holding'; holds[lane] = { n: best, ph: bp }; }
      else { best.state = 'hit'; bp.sum += best.w; }
      Snd.sfx.lane(lane, perfect);
      popup(lane, perfect ? 'Perfect' : 'Good', perfect ? '#FFE27A' : '#ffffff');
      return;
    }
    for (const ph of phrases) {
      for (const dcy of ph.decoys) {
        if (dcy.lane === lane && !dcy.hit && Math.abs(dcy.time - sTime) <= GOOD) {
          dcy.hit = true; ph.sum = Math.max(0, ph.sum - 0.75);
          Snd.sfx.zap(); popup(lane, 'Jelly!', '#FF9BD0');
          return;
        }
      }
    }
    const cur = currentPhrase();                              // a stray press lowers the accuracy of the phrase in play
    if (cur) cur.sum = Math.max(0, cur.sum - 0.5);
    Snd.sfx.thud(); popup(lane, 'Miss', '#FF7A7A');
  }
  function release(lane) {
    const h = holds[lane];
    if (!h) return;
    holds[lane] = null;
    const early = sTime < h.n.time + h.n.hold - 0.18;
    h.n.state = 'hit';
    h.ph.sum += h.n.w * (early ? 0.5 : 1);
    if (early) popup(lane, 'Let go early', '#FFB27A');
  }
  function resolvePhrase(ph) {
    ph.resolved = true;
    const acc = clamp(ph.sum / ph.N, 0, 1), pct = Math.round(acc * 100);
    ph.acc = acc;
    if (acc >= ph.thr) {
      if (acc >= 0.999) S.stats.phrases100++;
      const pts = catchFish(ph.sp, 0.75 + 0.5 * acc, null);
      ph.result = 'caught';
      popups.push({ lane: -1, text: ph.sp.name + ' caught! ' + pct + '%  +' + pts, color: '#FFE27A', age: 0 });
    } else {
      ph.result = 'escaped';
      missed(null);
      popups.push({ lane: -1, text: 'It escaped (' + pct + '%, needed ' + Math.round(ph.thr * 100) + '%)', color: '#FF7A7A', age: 0 });
    }
  }

  /* ---- drawing ---- */
  function fishGlyph(x, y, sp, s) {
    c.save(); c.translate(x, y); c.rotate(-Math.PI / 2);
    c.shadowColor = sp.accent; c.shadowBlur = 12;
    c.lineWidth = 3; c.strokeStyle = '#1B1F4B'; c.lineJoin = 'round'; c.fillStyle = sp.back;
    c.beginPath(); c.moveTo(-18 * s, 0); c.lineTo(-42 * s, -17 * s); c.lineTo(-34 * s, 0); c.lineTo(-42 * s, 17 * s); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0, 0, 28 * s, 13 * s, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = sp.belly; c.beginPath(); c.ellipse(1 * s, 7 * s, 18 * s, 3.5 * s, 0, 0, Math.PI); c.fill();
    c.fillStyle = sp.accent; c.beginPath(); c.moveTo(-4 * s, -13 * s); c.lineTo(6 * s, -24 * s); c.lineTo(12 * s, -12 * s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(15 * s, -4 * s, 4.5 * s, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1B1F4B'; c.beginPath(); c.arc(16.5 * s, -4 * s, 2.2 * s, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function jelly(x, y, t) {
    c.save(); c.translate(x, y);
    const pulse = 1 + 0.08 * Math.sin(t * 8);
    c.shadowColor = '#FF5FB0'; c.shadowBlur = 12;
    c.fillStyle = '#FF9BD0'; c.strokeStyle = '#1B1F4B'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, 18 * pulse, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.shadowBlur = 0; c.strokeStyle = '#C27BFF'; c.lineWidth = 3; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 7, 2); c.quadraticCurveTo(i * 7 + 5 * Math.sin(t * 6 + i), 14, i * 7 - 3, 24); c.stroke(); }
    c.restore();
  }
  function arrow(x, y, lane, size, color) {
    c.save(); c.translate(x, y); c.rotate([Math.PI, -Math.PI / 2, Math.PI / 2, 0][lane]);
    c.fillStyle = color; c.beginPath(); c.moveTo(size, 0); c.lineTo(-size * 0.7, -size * 0.8); c.lineTo(-size * 0.7, size * 0.8); c.closePath(); c.fill();
    c.restore();
  }
  function orb(x, y, r, color, alpha) {
    c.save(); c.globalAlpha = alpha;
    c.shadowColor = color; c.shadowBlur = 14;
    const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, color); g.addColorStop(1, color);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.shadowBlur = 0; c.lineWidth = 3; c.strokeStyle = '#1B1F4B'; c.stroke();
    c.restore();
  }
  function draw() {
    c.clearRect(0, 0, W, H);
    c.fillStyle = 'rgba(14,16,48,0.76)';
    c.beginPath(); if (c.roundRect) c.roundRect(0, 0, W, H, 22); else c.rect(0, 0, W, H); c.fill();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,0.4)'; c.stroke();
    for (let i = 0; i < 4; i++) {
      const g = c.createLinearGradient(0, HIT_Y, 0, H);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.1 + flash[i] * 1.6) + ')'); g.addColorStop(1, 'rgba(255,255,255,0.02)');
      c.fillStyle = g; c.fillRect(laneX(i), HEAD, LW, H - HEAD - 12);
    }
    const yOf = (t) => HIT_Y + (t - sTime) * speed;
    // notes, decoys and the fish leading each phrase
    for (const ph of phrases) {
      const rr = { common: 17, uncommon: 19, rare: 21, legendary: 23 }[ph.sp.rarity];
      for (const n of ph.notes) {
        if (n.state === 'hit') continue;
        const x = laneX(n.lane) + LW / 2, y = n.state === 'holding' ? HIT_Y : yOf(n.time), yEnd = yOf(n.time + n.hold);
        if (y > H + 30 && yEnd > H + 30) continue;
        const alpha = n.state === 'miss' ? 0.25 : 1;
        if (n.hold > 0) {
          c.save(); c.globalAlpha = alpha * 0.85; c.fillStyle = ph.sp.accent; c.strokeStyle = '#1B1F4B'; c.lineWidth = 3;
          c.beginPath(); c.roundRect ? c.roundRect(x - 11, Math.min(y, yEnd), 22, Math.abs(yEnd - y), 10) : c.rect(x - 11, Math.min(y, yEnd), 22, Math.abs(yEnd - y));
          c.fill(); c.stroke(); c.restore();
        }
        if (y > HEAD - 20) orb(x, y, rr, n.state === 'miss' ? '#8890B0' : ph.sp.accent, alpha);
      }
      for (const dcy of ph.decoys) {
        if (dcy.hit) continue;
        const y = yOf(dcy.time);
        if (y > HEAD - 20 && y < H + 30) jelly(laneX(dcy.lane) + LW / 2, y, sTime + dcy.lane);
      }
      if (!ph.resolved && ph.notes.length) {                  // the fish itself swims ahead of its notes
        const first = ph.notes.reduce((a, b) => (a.time < b.time ? a : b));
        const y = yOf(first.time) - 44;
        if (y > HEAD + 6 && y < H) fishGlyph(laneX(first.lane) + LW / 2, y, ph.sp, 0.62);
      }
    }
    // lantern ring receptors
    for (let i = 0; i < 4; i++) {
      const x = laneX(i) + LW / 2;
      c.beginPath(); c.arc(x, HIT_Y, 33, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,196,107,' + (0.12 + flash[i] * 2) + ')'; c.fill();
      c.lineWidth = 6; c.strokeStyle = COLORS[i]; c.stroke();
      arrow(x, HIT_Y, i, 14, COLORS[i]);
      c.font = '800 13px "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.7)';
      c.fillText(KEY_LABELS[i], x, HIT_Y + 52);
    }
    // header: the fish in play, with its accuracy bar and the line it has to clear
    const head = phrases.find((p) => !p.resolved) || phrases[phrases.length - 1];
    c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(10, 10, W - 20, HEAD - 14);
    if (head) {
      const col = RARITY[head.sp.rarity].color;
      fishGlyph(42, 34, head.sp, 0.7);
      c.textAlign = 'left'; c.font = '800 16px "Trebuchet MS", sans-serif'; c.lineWidth = 4; c.strokeStyle = '#1B1F4B'; c.fillStyle = col;
      c.strokeText(head.sp.name, 78, 28); c.fillText(head.sp.name, 78, 28);
      const bx = 78, bw = W - 78 - 20, by = 36;
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(bx, by, bw, 10);
      const pend = head.notes.filter((n) => n.state === 'pending' || n.state === 'holding').length;
      c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(bx, by, bw * clamp((head.sum + pend) / head.N, 0, 1), 10);   // best still possible
      c.fillStyle = head.sum / head.N >= head.thr ? '#4FD36B' : '#FFC46B'; c.fillRect(bx, by, bw * clamp(head.sum / head.N, 0, 1), 10);
      c.fillStyle = '#fff'; c.fillRect(bx + bw * head.thr - 1.5, by - 4, 3, 18);
    }
    c.font = '700 12px "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.55)';
    c.fillText(seg.bpm + ' BPM', W / 2, H - 9);
    // popups
    for (const p of popups) {
      c.globalAlpha = Math.max(0, 1 - p.age / (p.lane < 0 ? 1.6 : 0.8));
      c.font = '800 ' + (p.lane < 0 ? 16 : 18) + 'px "Trebuchet MS", sans-serif'; c.textAlign = 'center';
      c.lineWidth = 4; c.strokeStyle = '#1B1F4B'; c.fillStyle = p.color;
      const x = p.lane < 0 ? W / 2 : laneX(p.lane) + LW / 2, y = p.lane < 0 ? HIT_Y + 78 + p.age * 12 : HIT_Y + 62 + p.age * 40;
      c.strokeText(p.text, x, y); c.fillText(p.text, x, y);
      c.globalAlpha = 1;
    }
  }
  return {
    name: 'night',
    phrases, press, release, ticks, time() { return sTime; }, bpm() { return seg.bpm; },       // exposed for tests
    init() {
      cv.classList.remove('hidden');
      setMsg('Arrow keys or D F J K, or tap a lane. Hold the long notes', 28);
      setTimeout(() => G.mg && G.mg.name === 'night' && setMsg(''), 4200);
    },
    key(e, down) {
      const lane = KEYS[(e.key || '').toLowerCase()];
      if (lane === undefined) return;
      e.preventDefault();
      if (down) { if (!e.repeat) press(lane); } else release(lane);
    },
    pointer(e, type) {
      if (type === 'up') { if (ptrLane >= 0) release(ptrLane); ptrLane = -1; return; }
      if (type !== 'down') return;
      const r = cv.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      ptrLane = clamp(Math.floor(((e.clientX - r.left) / r.width * W - PAD) / (LW + GAP)), 0, 3);
      press(ptrLane);
    },
    update(dt) {
      sTime += dt;
      const widen = (G.tide > 0 ? 1.4 : 1);
      PERFECT = (0.08 + 0.012 * S.gear.lantern) * widen; GOOD = (0.16 + 0.02 * S.gear.lantern) * widen;
      // steady beat under the lanes: a kick on each beat, a tick on each eighth in between
      while (tickT <= sTime) {
        if (tickN % 2 === 0) { Snd.sfx.kick(); if (G.pulse < 0.25) G.pulse = 0.25; } else Snd.sfx.hat();
        ticks.push({ t: tickT, n: tickN, bpm: seg.bpm });
        if (ticks.length > 4000) ticks.shift();
        let next = tickT + seg.eighth; tickN++;
        if (segNext && next >= segNext.t0 - 1e-6) {                  // a new tempo starts here
          seg = segNext; segNext = null; next = seg.t0; tickN = 0;
          popups.push({ lane: -1, text: 'Tempo up! ' + seg.bpm + ' BPM', color: '#9FE8A8', age: 0 });
        }
        tickT = next;
      }
      if (sTime + APPROACH >= plannedEnd + 0.2) spawnPhrase();
      for (const ph of phrases) {
        if (ph.resolved) { ph.fade += dt; continue; }
        for (const n of ph.notes) {
          if (n.state === 'pending' && sTime - n.time > GOOD) { n.state = 'miss'; Snd.sfx.thud(); }
          else if (n.state === 'holding' && sTime >= n.time + n.hold - 0.02) { n.state = 'hit'; ph.sum += n.w; holds[n.lane] = null; }
        }
        if (sTime > ph.end) resolvePhrase(ph);
      }
      for (let i = phrases.length - 1; i >= 0; i--) if (phrases[i].resolved && phrases[i].fade > 2) phrases.splice(i, 1);
      for (let i = 0; i < 4; i++) flash[i] = Math.max(0, flash[i] - dt);
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].age += dt; if (popups[i].age > (popups[i].lane < 0 ? 1.6 : 0.8)) popups.splice(i, 1); }
      draw();
    },
    cleanup() { cv.classList.add('hidden'); setMsg(''); },
  };
}

/* ============================== ROUND FLOW ============================== */
const MG = { morning: MorningGame, afternoon: ReelGame, night: LaneGame };

function refreshPlanner() {
  checkAchievements();
  refreshAchButton();
  const chill = G.chill, quota = quotaFor(G.day);
  $('dayLabel').textContent = chill ? 'Chill mode' : 'Day ' + G.day;
  $('moneyTxt').textContent = '$' + S.money;
  $('prestigeTxt').textContent = 'Prestige ' + S.prestige + (S.prestige ? ' (+' + (S.prestige * PRESTIGE_STEP * 100).toFixed(1).replace(/\.0$/, '') + '%)' : '') + (S.master ? ' · Master Angler' : '');
  ['energyBar', 'energyTxt', 'careerBar', 'endDay', 'btnRetire'].forEach((id) => $(id).classList.toggle('hidden', chill));
  $('cpTxt').textContent = S.cp + ' career points';
  document.querySelectorAll('#planner [data-len]').forEach((b) => {
    const isGo = b.classList.contains('chillGo');
    b.classList.toggle('hidden', isGo ? !chill : chill);
    if (!chill && !isGo) {
      const ok = +b.dataset.len <= G.energy;
      b.disabled = !ok;
      b.title = ok ? '' : 'Not enough energy left today';
    }
  });
  if (chill) {
    $('plannerNote').textContent = 'No quota, no penalties, no limit. Fish as long as you like.';
    return;
  }
  $('energyTxt').textContent = fmtTime(G.energy) + ' energy';
  $('energyBar').firstElementChild.style.width = (G.energy / DAY_ENERGY * 100) + '%';
  $('qTxt').textContent = G.dayScore + ' / ' + quota;
  $('qBar').firstElementChild.style.width = Math.min(100, G.dayScore / quota * 100) + '%';
  $('qBar').firstElementChild.style.background = G.dayScore >= quota ? '#4FD36B' : '#F2A93B';
  [...$('lanterns').children].forEach((el, i) => el.classList.toggle('out', i >= MAX_STRIKES - G.strikes));
  $('endDay').classList.toggle('primary', G.energy <= 0 || G.dayScore >= quota);
  $('plannerNote').textContent = G.dayScore >= quota ? 'Quota met! Keep fishing for more, or end the day.'
    : (G.energy <= 0 ? 'Out of energy. End the day (a missed quota is a strike).' : 'Reach ' + quota + ' points before the day ends.');
}
function showPlanner() {
  G.mode = 'planner';
  Mus.set('menu'); Mus.setPlaying(false);
  $('results').classList.add('hidden');
  $('hud').classList.add('hidden');
  $('planner').classList.remove('hidden');
  refreshPlanner();
}
function startRound(slotName, len) {
  if (G.mode !== 'planner') return;
  if (G.chill ? len !== 0 : (len <= 0 || len > G.energy)) return;      // Chill rounds have no length; Career rounds cost energy
  if (galleryOn) setGallery(false);
  Snd.init(); Mus.set(slotName); Mus.setPlaying(true);
  G.slot = slotName; G.len = len; G.timeLeft = G.chill ? Infinity : len; G.elapsed = 0; G.score = 0; G.caught = []; G.misses = 0; G.grace = 0; G.streak = 0; G.bestStreak = 0;
  setSlot(slotName);
  G.mg = MG[slotName]();
  G.mode = 'countdown'; G.cd = 2.7;
  $('planner').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('hTimeLabel').textContent = G.chill ? 'TIME' : 'TIME LEFT';
  $('endRoundBtn').classList.toggle('hidden', !G.chill);
  G.lucky = false; G.tide = 0; G.buoy = false;
  refreshPowerups();
  $('powerups').classList.remove('hidden');
  $('cdTitle').textContent = SLOT_NAME[slotName] + ' · ' + MG_INFO[slotName].name;
  $('cdTip').textContent = MG_INFO[slotName].tip;
  $('countdown').classList.remove('hidden');
  refreshHud();
}
const SLOT_NAME = { morning: 'Morning', afternoon: 'Afternoon', night: 'Night' };
function endRound() {
  G.mode = 'results';
  Mus.set('menu'); Mus.setPlaying(false);
  G.mg.cleanup(); G.mg = null;
  if (!G.chill) { G.energy = Math.max(0, G.energy - G.len); G.dayScore += G.score; }
  if (G.lucky) S.items.lucky++;          // unused armed power-ups come back
  if (G.buoy) S.items.buoy++;
  G.lucky = false; G.buoy = false; G.tide = 0;
  trackRound();
  checkAchievements();
  save();
  $('hud').classList.add('hidden');
  $('endRoundBtn').classList.add('hidden');
  $('powerups').classList.add('hidden');
  const counts = {};
  G.caught.forEach((x) => { const o = counts[x.sp.id] || (counts[x.sp.id] = { sp: x.sp, n: 0, pts: 0 }); o.n++; o.pts += x.pts; });
  $('resTitle').textContent = G.caught.length ? 'Nice fishing!' : 'No luck this time';
  $('resSub').textContent = SLOT_NAME[G.slot] + ' · ' + MG_INFO[G.slot].name + ' · ' + (G.chill ? 'Chill, ' + fmtClock(G.elapsed) : fmtTime(G.len));
  $('resScore').textContent = G.score;
  $('resFish').textContent = G.caught.length;
  $('resMiss').textContent = G.misses;
  $('resExtra').textContent = G.bestStreak >= 2 ? 'Best streak: ' + G.bestStreak + ' in a row' : '';
  const rows = Object.values(counts).sort((a, b) => b.pts - a.pts);
  $('resList').innerHTML = rows.length ? rows.map((o) => '<li class="r-' + o.sp.rarity + '"><span>' + o.sp.name + ' x' + o.n + '</span><span>' + o.pts + '</span></li>').join('') : '<li><span>Nothing caught</span><span></span></li>';
  $('results').classList.remove('hidden');
}

/* ---- Career: end of day, quota, strikes ---- */
let endDayArmed = false, endDayTimer = 0;
function resetEndDayBtn() { endDayArmed = false; const b = $('endDay'); b.textContent = 'End day'; b.classList.remove('danger'); }
function endDay() {
  if (G.mode !== 'planner' || G.chill) return;
  const quota = quotaFor(G.day), met = G.dayScore >= quota;
  if (!met && !endDayArmed) {                 // ending the day below quota is a strike, so ask for a second click
    endDayArmed = true;
    $('endDay').textContent = 'Quota not met. Take a strike?'; $('endDay').classList.add('danger');
    endDayTimer = setTimeout(resetEndDayBtn, 3500);
    return;
  }
  clearTimeout(endDayTimer); resetEndDayBtn();
  resolveDay(quota, met);
}
function resolveDay(quota, met) {
  const earned = G.dayScore, reachedDay = G.day;
  let bonus = 0, over = false;
  if (met) {
    bonus = QUOTA_BONUS_MIN + Math.round((earned - quota) * QUOTA_BONUS_SHARE); S.money += bonus;
    S.stats.daysCleared++; G.runCleared++;
    if (G.strikes === MAX_STRIKES - 1) S.stats.comebacks++;          // cleared the quota on the last lantern
  } else { G.strikes++; over = G.strikes >= MAX_STRIKES; if (over) S.stats.runsLost++; }
  if (over) { showRunEnd(finishRun('lanterns', reachedDay)); return; }
  const strikesShown = G.strikes;
  G.day++; G.energy = DAY_ENERGY; G.dayScore = 0;
  setSlot('morning');
  save(); refreshPlanner();
  showDayEnd({ met, earned, quota, bonus, reachedDay, strikesShown });
}
function showDayEnd(r) {
  $('deTitle').textContent = r.met ? 'Quota met!' : 'Quota missed';
  $('deTitle').style.color = r.met ? '#9FE8A8' : '#FF9A9A';
  $('deSub').textContent = 'Day ' + r.reachedDay + ' of your run';
  const rows = ['<li><span>Points earned</span><b>' + r.earned + ' / ' + r.quota + '</b></li>'];
  if (r.met) rows.push('<li><span>Quota bonus</span><b>$' + r.bonus + '</b></li>');
  else rows.push('<li><span>Lanterns left</span><b>' + (MAX_STRIKES - r.strikesShown) + ' of ' + MAX_STRIKES + '</b></li>');
  rows.push('<li><span>Tomorrow\'s quota</span><b>' + quotaFor(r.reachedDay + 1) + '</b></li>');
  $('deStats').innerHTML = rows.join('');
  $('deNote').textContent = '';
  $('deLanterns').classList.remove('hidden');
  [...$('deLanterns').children].forEach((el, i) => el.classList.toggle('out', i >= MAX_STRIKES - r.strikesShown));
  $('deBtn').textContent = 'Next day';
  $('dayEnd').classList.remove('hidden');
}

/* ---- Career run end: pay out career points and start over from scratch ---- */
// Each cleared day pays 5 plus the day number (so later days pay more and a long run beats many short ones), plus 100 for a Master Angler.
const careerPoints = (cleared, master) => 5 * cleared + cleared * (cleared + 1) / 2 + (master ? 100 : 0);
function finishRun(reason, reachedDay) {
  const cleared = G.runCleared, species = heldSpecies(), master = S.master;
  const cp = careerPoints(cleared, master);
  S.cp += cp; G.bestRun = Math.max(G.bestRun, reachedDay);
  const info = { reason, cleared, species, master, cp, total: S.cp, reachedDay };
  applyLive(freshProfile(true), true);          // the next run starts with no money, fish, gear or power-ups
  setSlot('morning');
  save(); refreshPlanner();
  return info;
}
function showRunEnd(r) {
  const retired = r.reason === 'retire';
  $('deTitle').textContent = retired ? 'Run complete' : 'Run over';
  $('deTitle').style.color = retired ? '#FFE08A' : '#FF9A9A';
  $('deSub').textContent = retired ? 'You retired on day ' + r.reachedDay + '.' : 'All three lanterns went out on day ' + r.reachedDay + '.';
  $('deStats').innerHTML =
    '<li><span>Days cleared</span><b>' + r.cleared + '</b></li>' +
    '<li><span>Species held (not counted)</span><b>' + r.species + ' of ' + FISH.length + '</b></li>' +
    '<li><span>Master Angler bonus</span><b>' + (r.master ? '+100' : 'none') + '</b></li>' +
    '<li><span>Career points earned</span><b>+' + r.cp + '</b></li>' +
    '<li><span>Total career points</span><b>' + r.total + '</b></li>';
  $('deNote').textContent = 'Each cleared day pays 5 plus its day number, so long runs pay the most. Spend career points in the Wardrobe. Your next Career run starts from scratch, and your Chill game is untouched.';
  $('deLanterns').classList.add('hidden');
  $('deBtn').textContent = 'Start a new run';
  $('dayEnd').classList.remove('hidden');
}
let retireArmed = false, retireTimer = 0;
function resetRetireBtn() { retireArmed = false; const b = $('btnRetire'); b.textContent = 'Retire run'; b.classList.remove('danger'); }
function retireRun() {
  if (G.mode !== 'planner' || G.chill) return;
  if (!retireArmed) {                               // retiring ends the run and wipes it, so ask for a second click
    retireArmed = true;
    $('btnRetire').textContent = 'End this run and cash out?'; $('btnRetire').classList.add('danger');
    retireTimer = setTimeout(resetRetireBtn, 3500);
    return;
  }
  clearTimeout(retireTimer); resetRetireBtn();
  showRunEnd(finishRun('retire', G.day));
}

/* ---- mode select and the Master Angler win ---- */
const profileOf = (chill) => (G.chill === chill ? serializeLive(!chill) : store[chill ? 'chill' : 'career']);
function refreshModeSelect() {
  const c = profileOf(false), h = profileOf(true);
  const started = (c.day || 1) > 1 || (c.strikes | 0) > 0 || (c.inv || []).length > 0 || (c.money | 0) > 0 || (c.dayScore | 0) > 0;
  $('modeCareerInfo').textContent = (started ? 'Continue your run: day ' + (c.day || 1) + ', ' + (MAX_STRIKES - (c.strikes | 0)) + ' of ' + MAX_STRIKES + ' lanterns left' : 'Start a new run, from scratch') + (G.bestRun ? ' · best run ' + G.bestRun + ' days' : '');
  const n = (h.inv || []).length;
  $('modeChillInfo').textContent = n || h.money ? 'Picks up where you left off: ' + n + ' fish, $' + h.money : 'Your own fish, gear and money, kept between visits';
  $('modeCP').textContent = S.cp + ' career points';
}
function showModeSelect() { refreshModeSelect(); $('modeSelect').classList.remove('hidden'); }
function setMode(chill) {
  switchProfile(chill);
  $('modeSelect').classList.add('hidden');
  save();
  setSlot('morning');
  showPlanner();
}
function checkMaster() {
  if (S.master || !FISH.every((f) => S.owned[f.id])) return;
  S.master = true; S.money += MASTER_MONEY;
  save(); refreshPlanner();
  Snd.sfx.perfect();
  $('winStats').innerHTML =
    '<li><span>Species in your collection</span><b>' + FISH.length + ' of ' + FISH.length + '</b></li>' +
    '<li><span>Prestige</span><b>' + S.prestige + '</b></li>' +
    '<li><span>Fish in your inventory</span><b>' + S.inv.length + '</b></li>' +
    (G.chill ? '' : '<li><span>Career day</span><b>' + G.day + '</b></li>') +
    '<li><span>Reward</span><b>+' + Math.round((MASTER_BONUS - 1) * 100) + '% points forever and $' + MASTER_MONEY + '</b></li>';
  $('win').classList.remove('hidden');
}
function updateGame(dt, t) {
  G.grace = Math.max(0, G.grace - dt);
  G.shake = Math.max(0, G.shake - dt * 1.4);
  G.pulse = Math.max(0, G.pulse - dt * 2.2);
  if (G.mode === 'countdown') {
    G.cd -= dt;
    $('cdNum').textContent = G.cd > 0 ? Math.ceil(G.cd / 0.9) : 'Go!';
    if (G.cd <= 0) {
      G.mode = 'play';
      G.mg.init();
      setTimeout(() => $('countdown').classList.add('hidden'), 350);
    }
  } else if (G.mode === 'play') {
    if (G.tide > 0) { G.tide = Math.max(0, G.tide - dt); if (G.tide === 0) refreshPowerups(); }
    if (G.chill) G.elapsed += dt; else G.timeLeft -= dt;
    G.mg.update(dt, t);
    refreshHud();
    if (!G.chill && G.timeLeft <= 0) { G.timeLeft = 0; refreshHud(); endRound(); }
  } else if (G.mode === 'planner' && G.boatVx) {
    G.boatVx = 0;
  }
  // between rounds the boat drifts back to the middle
  if (G.mode !== 'play') boat.position.x += (0 - boat.position.x) * (1 - Math.exp(-5 * dt));
}

/* ============================== SCREENS: sort catch, shop, collection, power-ups ============================== */
function mkBtn(text, cls) {
  const b = document.createElement('button');
  b.className = 'btn' + (cls ? ' ' + cls : ''); b.textContent = text;
  return b;
}
// A small flat fish picture for the lists. dark = unknown species (silhouette with a question mark).
function drawFishIcon(c, sp, W, Hh, dark) {
  c.clearRect(0, 0, W, Hh);
  c.save(); c.translate(W / 2, Hh / 2);
  c.lineJoin = 'round'; c.lineCap = 'round';
  const ink = dark ? '#0A0C28' : '#1B1F4B';
  if (sp.type === 'eel') {
    const cols = ['#4DFFC3', '#5FC8FF', '#8F8CFF', '#C57CFF', '#FF7CD8'], n = 14;
    for (let i = n - 1; i >= 0; i--) {
      const t = i / (n - 1), x = W * 0.4 - t * W * 0.8, y = Math.sin(t * 6) * Hh * 0.18, r = Hh * (0.17 - t * 0.09);
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = dark ? '#2A2F66' : cols[Math.min(4, Math.floor(t * 4.99))]; c.fill();
      c.lineWidth = 3; c.strokeStyle = ink; c.stroke();
    }
  } else {
    const rx = W * 0.28, ry = clamp(rx * sp.h / sp.len * 1.15, Hh * 0.12, Hh * 0.42);
    const back = dark ? '#2A2F66' : sp.back, belly = dark ? '#3A4080' : sp.belly, accent = dark ? '#2A2F66' : sp.accent;
    c.lineWidth = 3; c.strokeStyle = ink;
    c.fillStyle = accent; c.beginPath(); c.moveTo(-rx * 0.7, 0); c.lineTo(-rx * 1.45, -ry * 0.95); c.lineTo(-rx * 1.2, 0); c.lineTo(-rx * 1.45, ry * 0.95); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = back; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = belly; c.beginPath(); c.ellipse(0, ry * 0.45, rx * 0.8, ry * 0.32, 0, 0, Math.PI); c.fill();
    c.fillStyle = accent; c.beginPath(); c.moveTo(-rx * 0.2, -ry * 0.9); c.lineTo(rx * 0.1, -ry * 1.55); c.lineTo(rx * 0.45, -ry * 0.85); c.closePath(); c.fill(); c.stroke();
    if (!dark) {
      const er = Math.max(3.5, ry * 0.26);
      c.fillStyle = '#fff'; c.beginPath(); c.arc(rx * 0.55, -ry * 0.2, er, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1B1F4B'; c.beginPath(); c.arc(rx * 0.6, -ry * 0.2, er * 0.5, 0, Math.PI * 2); c.fill();
    }
  }
  if (dark) { c.fillStyle = 'rgba(255,255,255,0.6)'; c.font = '800 28px "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.fillText('?', 0, 10); }
  c.restore();
}
function toast(text) {
  setMsg(text, 270);
  setTimeout(() => { if (G.mode === 'planner') setMsg(''); }, 4800);
}

/* ---- sort your catch: choose how many of each species to keep; the rest is sold ---- */
let sortList = [], sortKeep = {};
function sortTotals() {
  let money = 0, kept = 0, prestige = 0;
  sortList.forEach((st) => {
    const k = sortKeep[st.sp.id];
    kept += k;
    st.fish.forEach((f, i) => { if (i >= k) money += fishValue(f); });
    if (k > 0 && !S.owned[st.sp.id]) prestige += PRESTIGE[st.sp.rarity];
  });
  return { money, kept, prestige };
}
function renderSortTotals() {
  const t = sortTotals();
  $('sortTotals').textContent = 'Sell for $' + t.money + ' · Keep ' + t.kept + ' fish' + (t.prestige ? ' · +' + t.prestige + ' prestige' : '');
}
function updateSortRow(st) {
  const k = sortKeep[st.sp.id], row = st.row;
  row.querySelector('.kc').textContent = k === 0 ? 'Sell all' : 'Keep ' + k + ' of ' + st.fish.length;
  row.querySelector('.minus').disabled = k <= 0;
  row.querySelector('.plus').disabled = k >= st.fish.length;
}
function setSortKeep(fn) { sortList.forEach((st) => { sortKeep[st.sp.id] = clamp(fn(st), 0, st.fish.length); updateSortRow(st); }); renderSortTotals(); }
function showSort() {
  const stacks = {};
  G.caught.forEach((c) => { (stacks[c.sp.id] || (stacks[c.sp.id] = { sp: c.sp, fish: [] })).fish.push(c); });
  sortList = Object.values(stacks).sort((a, b) => sellValue(b.sp) - sellValue(a.sp));
  sortList.forEach((st) => st.fish.sort((a, b) => fishValue(b) - fishValue(a)));      // the best fish are the ones you keep
  sortKeep = {};
  const box = $('sortList'); box.innerHTML = '';
  sortList.forEach((st) => {
    const isNew = !S.owned[st.sp.id];
    sortKeep[st.sp.id] = st.fish.length;                 // by default every fish goes to the inventory; sell now with "-", or later from the Inventory
    const row = document.createElement('div'); row.className = 'srow'; st.row = row;
    const cv = document.createElement('canvas'); cv.width = 168; cv.height = 96;
    drawFishIcon(cv.getContext('2d'), st.sp, 168, 96, false);
    const best = st.fish[0];
    const nm = document.createElement('div'); nm.className = 'nm r-' + st.sp.rarity;
    nm.innerHTML = st.sp.name + '<small>x' + st.fish.length + ' · best $' + fishValue(best) + ' (' + best.cm + ' cm' + (best.perfect ? ', perfect' : '') + ') · ' + (isNew ? 'NEW species' : 'in your collection') + '</small>';
    const opts = document.createElement('div'); opts.className = 'opts';
    const minus = mkBtn('-', 'minus'), plus = mkBtn('+', 'plus'), kc = document.createElement('span'); kc.className = 'kc'; kc.style.minWidth = '74px'; kc.style.textAlign = 'center';
    minus.onclick = () => { sortKeep[st.sp.id]--; updateSortRow(st); renderSortTotals(); };
    plus.onclick = () => { sortKeep[st.sp.id]++; updateSortRow(st); renderSortTotals(); };
    opts.append(minus, kc, plus);
    row.append(cv, nm, opts);
    box.appendChild(row);
    updateSortRow(st);
  });
  renderSortTotals();
  $('results').classList.add('hidden');
  $('sortScreen').classList.remove('hidden');
}
function confirmSort() {
  const before = SLOTS.map((s) => slotComplete(s)), prestigeBefore = S.prestige;
  let sold = 0, soldN = 0;
  sortList.forEach((st) => {
    const k = sortKeep[st.sp.id];
    st.fish.forEach((f, i) => {
      if (i < k) S.inv.push({ uid: nextUid++, sp: f.sp, cm: f.cm, ratio: f.ratio, perfect: f.perfect, day: G.chill ? 0 : G.day, slot: f.slot });
      else { sold += fishValue(f); soldN++; }
    });
  });
  S.money += sold; S.stats.sold += soldN;
  recalc(); save();
  $('sortScreen').classList.add('hidden');
  showPlanner();
  const done = SLOTS.filter((s, i) => !before[i] && slotComplete(s)), gained = S.prestige - prestigeBefore;
  if (done.length) { Snd.sfx.perfect(); toast('Set complete: ' + done.map((s) => SLOT_NAME[s]).join(' and ') + '! +10% points in ' + (done.length > 1 ? 'those times' : 'that time') + ' of day'); }
  else if (gained > 0) toast('New species added to your collection (+' + gained + ' prestige). Sold ' + soldN + ' for $' + sold);
  else if (soldN) toast('Sold ' + soldN + ' fish for $' + sold);
  checkMaster();
}

/* ---- shop ---- */
function renderShop() {
  $('shopMoney').textContent = '$' + S.money;
  const box = $('shopList'); box.innerHTML = '';
  const head = (t) => { const h = document.createElement('h3'); h.textContent = t; box.appendChild(h); };
  head('Gear (permanent)');
  GEAR.forEach((g) => {
    const lvl = S.gear[g.id], max = lvl >= g.costs.length;
    const row = document.createElement('div'); row.className = 'shop-row';
    const info = document.createElement('div'); info.className = 'nm'; info.innerHTML = g.name + '<small>' + g.desc + '</small>';
    const pips = document.createElement('div'); pips.className = 'pips';
    for (let i = 0; i < g.costs.length; i++) pips.innerHTML += '<i class="' + (i < lvl ? 'on' : '') + '"></i>';
    const b = mkBtn(max ? 'Maxed' : '$' + g.costs[lvl]);
    b.disabled = max || S.money < g.costs[lvl];
    b.onclick = () => { S.money -= g.costs[lvl]; S.gear[g.id]++; save(); renderShop(); refreshPlanner(); };
    row.append(info, pips, b); box.appendChild(row);
  });
  head('Power-ups (use during a round with keys 1, 2, 3)');
  ITEMS.forEach((it, i) => {
    const have = S.items[it.id];
    const row = document.createElement('div'); row.className = 'shop-row';
    const info = document.createElement('div'); info.className = 'nm'; info.innerHTML = '[' + (i + 1) + '] ' + it.name + '<small>' + it.desc + ' You have ' + have + '.</small>';
    const b = mkBtn(have >= 9 ? 'Full' : '$' + it.cost);
    b.disabled = have >= 9 || S.money < it.cost;
    b.onclick = () => { S.money -= it.cost; S.items[it.id]++; save(); renderShop(); refreshPlanner(); };
    row.append(info, b); box.appendChild(row);
  });
}
function showShop() { renderShop(); $('shop').classList.remove('hidden'); }

/* ---- collection: which species you hold (sell the last one and it leaves the collection) ---- */
function renderCollection() {
  const have = FISH.filter((f) => S.owned[f.id]).length;
  $('colSummary').textContent = have + ' of ' + FISH.length + ' species · Prestige ' + S.prestige + ' (+' + (S.prestige * PRESTIGE_STEP * 100).toFixed(1).replace(/\.0$/, '') + '% points)';
  const box = $('colList'); box.innerHTML = '';
  SLOTS.forEach((s) => {
    const list = FISH.filter((f) => f.slot === s), got = list.filter((f) => S.owned[f.id]).length;
    const shelf = document.createElement('div'); shelf.className = 'shelf';
    const h = document.createElement('h3');
    h.innerHTML = '<span>' + SLOT_NAME[s] + '</span><small>' + got + ' / ' + list.length + (got === list.length ? ' · Set complete: +10% points' : ' · complete the set for +10% points') + '</small>';
    shelf.appendChild(h);
    const grid = document.createElement('div'); grid.className = 'grid';
    list.forEach((sp) => {
      const n = S.owned[sp.id] || 0;
      const cell = document.createElement('div'); cell.className = 'cell' + (n ? '' : ' missing');
      const cv = document.createElement('canvas'); cv.width = 168; cv.height = 96;
      drawFishIcon(cv.getContext('2d'), sp, 168, 96, !n);
      const nm = document.createElement('div'); nm.className = 'r-' + sp.rarity; nm.style.fontWeight = '700';
      nm.textContent = n ? sp.name : '???';
      const rar = document.createElement('small'); rar.style.opacity = '0.8'; rar.textContent = sp.rarity + (n ? ' · holding ' + n : ' · from $' + sellValue(sp));
      cell.append(cv, nm, rar); grid.appendChild(cell);
    });
    shelf.appendChild(grid); box.appendChild(shelf);
  });
}
function showCollection() { renderCollection(); $('collection').classList.remove('hidden'); }

/* ---- inventory: every fish you are holding, one by one ---- */
const PATTERN_TIPS = { steady: 'a steady needle', pendulum: 'a needle that slows at the edges', twitch: 'a needle that bursts and crawls', dash: 'a needle that suddenly reverses', stopgo: 'a needle that freezes, then lunges', swell: 'a green zone that breathes in and out' };
function speciesTip(sp) {
  if (sp.slot === 'morning') return { common: 'Leaps in a plain arc.', uncommon: 'Skips along the water, then makes the big leap.', rare: 'Zigzags at the top of its jump.', legendary: 'Leaps with no landing ring. Watch for its shadow.' }[sp.rarity];
  if (sp.slot === 'afternoon') {
    const plan = REEL_PLAN[sp.id] || ['steady'];
    return 'Reel it in against ' + plan.map((p) => PATTERN_TIPS[p]).join(', then ') + '.' + (plan.length > 1 ? ' It takes ' + plan.length + ' hits in a row.' : '');
  }
  let n = 0, hold = false, chord = false, decoy = false;
  PHRASES[sp.id].forEach((x) => { if (x.d) { decoy = true; return; } n += Array.isArray(x.l) ? x.l.length : 1; if (Array.isArray(x.l)) chord = true; if (x.h) hold = true; });
  return 'Its phrase has ' + n + ' notes' + (chord ? ', with chords' : '') + (hold ? ', with hold notes' : '') + (decoy ? ', and a decoy jellyfish' : '') + '. You need ' + Math.round(THRESHOLD[sp.rarity] * 100) + '% accuracy to catch it.';
}
let invFilter = 'all', invSortBy = 'new', detailIdx = 0;
function invList() {
  const list = S.inv.filter((f) => invFilter === 'all' || f.sp.slot === invFilter);
  const rank = { common: 0, uncommon: 1, rare: 2, legendary: 3 };
  if (invSortBy === 'value') list.sort((a, b) => fishValue(b) - fishValue(a));
  else if (invSortBy === 'rarity') list.sort((a, b) => rank[b.sp.rarity] - rank[a.sp.rarity] || fishValue(b) - fishValue(a));
  else list.sort((a, b) => b.uid - a.uid);
  return list;
}
function sellFish(f) {
  const i = S.inv.indexOf(f);
  if (i < 0) return 0;
  const v = fishValue(f);
  S.inv.splice(i, 1); S.money += v; S.stats.sold++;
  recalc(); save(); refreshPlanner(); Snd.sfx.catch();
  return v;
}
// A Sell button that needs a second click when it would remove the last fish of a species from the collection.
function makeSellButton(f, after) {
  const price = '$' + fishValue(f), last = S.owned[f.sp.id] === 1;
  const b = mkBtn('Sell ' + price);
  let armed = false, t = 0;
  b.onclick = (e) => {
    e.stopPropagation();
    if (last && !armed) {
      armed = true; b.textContent = 'Sure? Leaves collection'; b.classList.add('danger');
      t = setTimeout(() => { armed = false; b.textContent = 'Sell ' + price; b.classList.remove('danger'); }, 3000);
      return;
    }
    clearTimeout(t);
    const v = sellFish(f);
    $('invNote').textContent = 'Sold ' + f.sp.name + ' (' + f.cm + ' cm) for $' + v + '.';
    after();
  };
  return b;
}
function renderInventory() {
  const total = S.inv.reduce((a, f) => a + fishValue(f), 0);
  $('invSummary').textContent = S.inv.length + ' fish · worth $' + total + ' · you have $' + S.money;
  const tabs = $('invTabs'); tabs.innerHTML = '';
  [['all', 'All'], ['morning', 'Morning'], ['afternoon', 'Afternoon'], ['night', 'Night']].forEach(([k, label]) => {
    const n = k === 'all' ? S.inv.length : S.inv.filter((f) => f.sp.slot === k).length;
    const b = mkBtn(label + ' (' + n + ')', invFilter === k ? 'on' : '');
    b.onclick = () => { invFilter = k; renderInventory(); };
    tabs.appendChild(b);
  });
  $('invSort').value = invSortBy;
  const list = invList(), grid = $('invGrid'); grid.innerHTML = '';
  if (!list.length) { grid.innerHTML = '<div class="sub" style="grid-column:1/-1">No fish here yet. When you sort a catch, choose to keep fish and they will show up here.</div>'; }
  list.forEach((f, idx) => {
    const card = document.createElement('div'); card.className = 'cell fcard';
    const cv = document.createElement('canvas'); cv.width = 168; cv.height = 96;
    drawFishIcon(cv.getContext('2d'), f.sp, 168, 96, false);
    const nm = document.createElement('div'); nm.className = 'r-' + f.sp.rarity; nm.style.fontWeight = '700'; nm.textContent = f.sp.name;
    const sz = document.createElement('small'); sz.style.display = 'block'; sz.textContent = f.cm + ' cm' + (f.perfect ? ' · perfect' : '');
    const when = document.createElement('small'); when.style.cssText = 'display:block;opacity:.75'; when.textContent = (f.day ? 'Day ' + f.day : 'Chill') + ' · ' + SLOT_NAME[f.slot];
    card.append(cv, nm, sz, when, makeSellButton(f, renderInventory));
    card.onclick = () => openDetail(idx);
    grid.appendChild(card);
  });
}
function showInventory() { $('invNote').textContent = ''; renderInventory(); $('inventory').classList.remove('hidden'); }
function sellDuplicates() {
  const best = {};
  S.inv.forEach((f) => { if (!best[f.sp.id] || fishValue(f) > fishValue(best[f.sp.id])) best[f.sp.id] = f; });
  const sell = S.inv.filter((f) => best[f.sp.id] !== f);
  let v = 0;
  sell.forEach((f) => { v += fishValue(f); });
  if (!sell.length) { $('invNote').textContent = 'No duplicates to sell.'; return; }
  S.inv = S.inv.filter((f) => best[f.sp.id] === f);
  S.money += v; S.stats.sold += sell.length; recalc(); save(); refreshPlanner(); Snd.sfx.catch();
  $('invNote').textContent = 'Sold ' + sell.length + ' duplicates for $' + v + ', keeping the best of each species.';
  renderInventory();
}
function openDetail(idx) { detailIdx = idx; renderDetail(); $('fishDetail').classList.remove('hidden'); }
function renderDetail() {
  const list = invList();
  if (!list.length) { $('fishDetail').classList.add('hidden'); return; }
  detailIdx = clamp(detailIdx, 0, list.length - 1);
  const f = list[detailIdx], sp = f.sp, n = S.owned[sp.id];
  drawFishIcon($('detailIcon').getContext('2d'), sp, 336, 192, false);
  $('detailName').textContent = sp.name;
  $('detailName').className = 'r-' + sp.rarity;
  $('detailSub').textContent = sp.rarity + ' · ' + SLOT_NAME[sp.slot] + ' fish · ' + (detailIdx + 1) + ' of ' + list.length;
  const size = f.ratio > 1.12 ? 'large' : (f.ratio < 0.92 ? 'small' : 'average');
  $('detailStats').innerHTML =
    '<li><span>Size</span><b>' + f.cm + ' cm (' + size + ' for its kind)</b></li>' +
    '<li><span>Caught</span><b>' + (f.day ? 'Day ' + f.day : 'Chill mode') + ', ' + SLOT_NAME[f.slot].toLowerCase() + '</b></li>' +
    '<li><span>Quality</span><b>' + (f.perfect ? 'Perfect catch (+25% value)' : 'Regular catch') + '</b></li>' +
    '<li><span>Worth</span><b>$' + fishValue(f) + ' <small>(species base $' + sellValue(sp) + ')</small></b></li>' +
    '<li><span>Collection</span><b>' + (n > 1 ? 'You hold ' + n + ' of this species' : 'Your only ' + sp.name + ' (selling it removes it from the collection, -' + PRESTIGE[sp.rarity] + ' prestige)') + '</b></li>';
  $('detailTip').textContent = 'How to catch it: ' + speciesTip(sp);
  const box = $('detailSell'); box.innerHTML = '';
  box.appendChild(makeSellButton(f, () => { renderInventory(); renderDetail(); }));
  $('detailPrev').disabled = detailIdx <= 0;
  $('detailNext').disabled = detailIdx >= list.length - 1;
}

/* ---- achievements screen ---- */
function refreshAchButton() { $('btnAch').textContent = 'Achievements (' + ACH.filter((a) => S.ach[a.id]).length + '/' + ACH.length + ')'; }
function renderAchievements() {
  const got = ACH.filter((a) => S.ach[a.id]).length;
  $('achSummary').textContent = got + ' of ' + ACH.length + ' unlocked';
  $('achBar').firstElementChild.style.width = (got / ACH.length * 100) + '%';
  const box = $('achList'); box.innerHTML = '';
  [...new Set(ACH.map((a) => a.cat))].forEach((cat) => {
    const list = ACH.filter((a) => a.cat === cat);
    const h = document.createElement('h3');
    h.innerHTML = '<span></span><small>' + list.filter((a) => S.ach[a.id]).length + ' / ' + list.length + '</small>';
    h.firstChild.textContent = cat;
    box.appendChild(h);
    list.forEach((a) => {
      const on = !!S.ach[a.id];
      const row = document.createElement('div'); row.className = 'arow' + (on ? ' on' : '');
      const ico = document.createElement('div'); ico.className = 'aico'; ico.textContent = on ? '✓' : '';
      const nm = document.createElement('div'); nm.className = 'nm'; nm.innerHTML = '<span></span><small></small>';
      nm.firstChild.textContent = a.name; nm.lastChild.textContent = a.desc;
      const pr = document.createElement('div'); pr.className = 'ap';
      if (!on && a.prog) { const p = a.prog(); pr.textContent = Math.min(p[0], p[1]) + ' / ' + p[1]; }
      row.append(ico, nm, pr);
      box.appendChild(row);
    });
  });
}
function showAchievements() { renderAchievements(); $('achievements').classList.remove('hidden'); }

/* ---- cosmetics: bought with career points, shared by Career and Chill ---- */
// v holds the colors: boat [body, lower hull], coat [coat, darker trim], hat [hat, band], the rest a single color.
const COSMETICS = {
  boat: { name: 'Boat paint', items: [
    { id: 'terracotta', name: 'Terracotta', cost: 0,   v: ['#D2703F', '#A9532F'] },
    { id: 'ocean',      name: 'Ocean blue', cost: 80,  v: ['#3F82C4', '#2D5F96'] },
    { id: 'mint',       name: 'Mint',       cost: 120, v: ['#4DBF9A', '#2F8F73'] },
    { id: 'rose',       name: 'Rose',       cost: 120, v: ['#E8758A', '#B9506A'] },
    { id: 'midnight',   name: 'Midnight',   cost: 200, v: ['#4A4F9A', '#30346F'] },
    { id: 'gold',       name: 'Gold',       cost: 400, v: ['#E5B93C', '#B38A22'] } ] },
  coat: { name: 'Raincoat', items: [
    { id: 'none',   name: 'Bare fur',     cost: 0,   v: null },
    { id: 'yellow', name: 'Sunny yellow', cost: 60,   v: ['#F4B22E', '#D98A1F'] },
    { id: 'red',    name: 'Red',          cost: 80,  v: ['#E0524A', '#B53A34'] },
    { id: 'green',  name: 'Green',        cost: 80,  v: ['#4FB36B', '#37894F'] },
    { id: 'blue',   name: 'Blue',         cost: 120, v: ['#4E7FD0', '#3A60A3'] },
    { id: 'purple', name: 'Purple',       cost: 200, v: ['#8B5CD6', '#6B43AD'] } ] },
  hat: { name: 'Beanie', items: [
    { id: 'none',  name: 'No hat', cost: 0,   v: null },
    { id: 'sunny', name: 'Sunny',  cost: 40,   v: ['#F7CB3E', '#D9503A'] },
    { id: 'red',   name: 'Red',    cost: 60,  v: ['#E0524A', '#F7CB3E'] },
    { id: 'blue',  name: 'Blue',   cost: 60,  v: ['#4E7FD0', '#F7CB3E'] },
    { id: 'green', name: 'Green',  cost: 80,  v: ['#4FB36B', '#F7CB3E'] },
    { id: 'night', name: 'Night',  cost: 150, v: ['#2F3358', '#FFC46B'] } ] },
  lantern: { name: 'Lantern glow', items: [
    { id: 'amber', name: 'Amber', cost: 0,   v: ['#FFC46B'] },
    { id: 'teal',  name: 'Teal',  cost: 100, v: ['#6FE3D0'] },
    { id: 'pink',  name: 'Pink',  cost: 100, v: ['#FF8FD0'] },
    { id: 'blue',  name: 'Blue',  cost: 100, v: ['#9FB4FF'] },
    { id: 'green', name: 'Green', cost: 150, v: ['#9FE870'] } ] },
  bobber: { name: 'Bobber', items: [
    { id: 'red',   name: 'Red',   cost: 0,  v: ['#E8503A'] },
    { id: 'blue',  name: 'Blue',  cost: 40, v: ['#3E8FE0'] },
    { id: 'green', name: 'Green', cost: 40, v: ['#4FD36B'] },
    { id: 'gold',  name: 'Gold',  cost: 80, v: ['#FFD14A'] },
    { id: 'pink',  name: 'Pink',  cost: 80, v: ['#FF8FD0'] } ] },
  net: { name: 'Net', items: [
    { id: 'cream',  name: 'Cream',  cost: 0,   v: ['#F6E8C8'] },
    { id: 'silver', name: 'Silver', cost: 60,  v: ['#C9D2DC'] },
    { id: 'copper', name: 'Copper', cost: 100, v: ['#D98A5A'] },
    { id: 'teal',   name: 'Teal',   cost: 120, v: ['#6FE3D0'] },
    { id: 'gold',   name: 'Gold',   cost: 200, v: ['#FFD45E'] } ] },
};
function defaultEquip() { const e = {}; Object.keys(COSMETICS).forEach((k) => { e[k] = COSMETICS[k].items[0].id; }); return e; }
const cosItem = (cat) => COSMETICS[cat].items.find((x) => x.id === S.cosEq[cat]) || COSMETICS[cat].items[0];
const cosOwned = (cat, it) => it.cost === 0 || !!(S.cosOwned[cat] && S.cosOwned[cat][it.id]);
function cosNetColor() { return cosItem('net').v[0]; }
function applyCosmetics() {
  const b = cosItem('boat').v; COS.paintHull(b[0], b[1]);
  const c = cosItem('coat').v, h = cosItem('hat').v;
  if (c) { COS.coat.color.set(c[0]); COS.coatDark.color.set(c[1]); }
  if (h) { COS.hat.color.set(h[0]); COS.band.color.set(h[1]); }
  COS.setWear(!!c, !!h);
  const l = cosItem('lantern').v[0]; lanternMat.emissive.set(l); lanternGlow.material.color.set(l); lanternLight.color.set(l);
  COS.bobberTop.color.set(cosItem('bobber').v[0]);
}
function renderWardrobe() {
  $('wardCP').textContent = S.cp + ' career points';
  const box = $('wardList'); box.innerHTML = '';
  Object.keys(COSMETICS).forEach((cat) => {
    const def = COSMETICS[cat];
    const h = document.createElement('h3'); h.textContent = def.name; box.appendChild(h);
    const row = document.createElement('div'); row.className = 'cosrow';
    def.items.forEach((it) => {
      const owned = cosOwned(cat, it), eq = S.cosEq[cat] === it.id;
      const b = document.createElement('button'); b.className = 'cos' + (eq ? ' eq' : '') + (owned ? '' : ' locked');
      const sw = document.createElement('span'); sw.className = 'sw'; sw.style.background = it.v ? it.v[0] : '#F2F7FC';
      const nm = document.createElement('b'); nm.textContent = it.name;
      const st = document.createElement('small'); st.textContent = eq ? 'Equipped' : (owned ? 'Equip' : it.cost + ' points');
      b.append(sw, nm, st);
      b.onclick = () => {
        if (!owned) {
          if (S.cp < it.cost) { $('wardNote').textContent = 'You need ' + (it.cost - S.cp) + ' more career points for ' + it.name + '.'; return; }
          S.cp -= it.cost; (S.cosOwned[cat] || (S.cosOwned[cat] = {}))[it.id] = 1;
          $('wardNote').textContent = 'Bought ' + def.name.toLowerCase() + ': ' + it.name + '.';
        } else $('wardNote').textContent = '';
        S.cosEq[cat] = it.id;
        applyCosmetics(); save(); renderWardrobe(); refreshPlanner();
      };
      row.appendChild(b);
    });
    box.appendChild(row);
  });
}
function showWardrobe() { $('wardNote').textContent = ''; renderWardrobe(); $('wardrobe').classList.remove('hidden'); }

/* ---- power-ups during a round ---- */
const puBtns = ITEMS.map((it, i) => {
  const b = document.createElement('button');
  b.className = 'btn pu';
  b.onclick = () => usePowerup(i);
  $('powerups').appendChild(b);
  return b;
});
function refreshPowerups() {
  ITEMS.forEach((it, i) => {
    const on = it.id === 'lucky' ? G.lucky : (it.id === 'tide' ? G.tide > 0 : G.buoy);
    const b = puBtns[i];
    b.textContent = '[' + (i + 1) + '] ' + it.name + ' x' + S.items[it.id];
    b.classList.toggle('active', on);
    b.disabled = !on && S.items[it.id] <= 0;
  });
}
function usePowerup(i) {
  const it = ITEMS[i];
  if (G.mode !== 'play' || S.items[it.id] <= 0) return;
  if (it.id === 'lucky') { if (G.lucky) return; G.lucky = true; }
  else if (it.id === 'tide') { if (G.tide > 0) return; G.tide = TIDE_SECONDS; }
  else { if (G.buoy) return; G.buoy = true; }
  S.items[it.id]--; S.stats.used[it.id] = 1;
  save();
  refreshPowerups();
  Snd.sfx.stage();
  floatText(window.innerWidth / 2, 130, it.name + '!', 'good');
}

/* ============================== UI WIRING ============================== */
function setGallery(on) {
  galleryOn = on;
  $('btnGallery').classList.toggle('on', on);
  $('planner').classList.toggle('hidden', on || G.mode !== 'planner');
  $('galBack').classList.toggle('hidden', !on);
  labelEls.forEach((l) => { if (!on) l.style.display = 'none'; });
}
document.querySelectorAll('#planner .slot').forEach((card) => {
  card.addEventListener('mouseenter', () => { if (G.mode === 'planner' && !galleryOn) setSlot(card.dataset.slot); });
  card.querySelectorAll('[data-len]').forEach((b) => b.addEventListener('click', () => startRound(card.dataset.slot, +b.dataset.len)));
});
$('endDay').addEventListener('click', endDay);
$('btnGallery').addEventListener('click', () => setGallery(true));
$('galBack').addEventListener('click', () => setGallery(false));
$('resContinue').addEventListener('click', () => { if (G.caught.length) showSort(); else showPlanner(); });
$('sortConfirm').addEventListener('click', confirmSort);
$('sortKeepNew').addEventListener('click', () => setSortKeep((st) => (S.owned[st.sp.id] ? 0 : 1)));
$('sortKeepAll').addEventListener('click', () => setSortKeep((st) => st.fish.length));
$('sortSellAll').addEventListener('click', () => setSortKeep(() => 0));
$('modeCareer').addEventListener('click', () => setMode(false));
$('modeChill').addEventListener('click', () => setMode(true));
$('btnMode').addEventListener('click', () => { if (G.mode === 'planner') showModeSelect(); });
$('endRoundBtn').addEventListener('click', () => { if (G.mode === 'play' && G.chill) endRound(); });
$('deBtn').addEventListener('click', () => $('dayEnd').classList.add('hidden'));
$('winBtn').addEventListener('click', () => $('win').classList.add('hidden'));
$('btnWardrobe').addEventListener('click', showWardrobe);
$('btnWardrobe2').addEventListener('click', showWardrobe);
$('wardClose').addEventListener('click', () => $('wardrobe').classList.add('hidden'));
$('btnRetire').addEventListener('click', retireRun);
$('btnAch').addEventListener('click', showAchievements);
$('achClose').addEventListener('click', () => $('achievements').classList.add('hidden'));
$('btnInventory').addEventListener('click', showInventory);
$('invClose').addEventListener('click', () => $('inventory').classList.add('hidden'));
$('invSort').addEventListener('change', (e) => { invSortBy = e.target.value; renderInventory(); });
$('invSellDup').addEventListener('click', sellDuplicates);
$('detailClose').addEventListener('click', () => $('fishDetail').classList.add('hidden'));
$('detailPrev').addEventListener('click', () => { detailIdx--; renderDetail(); });
$('detailNext').addEventListener('click', () => { detailIdx++; renderDetail(); });
$('btnShop').addEventListener('click', showShop);
$('btnCollection').addEventListener('click', showCollection);
$('shopClose').addEventListener('click', () => $('shop').classList.add('hidden'));
$('colClose').addEventListener('click', () => $('collection').classList.add('hidden'));
$('resetSave').addEventListener('click', () => {
  if (window.confirm('Erase all progress (money, collection, gear, day)? This cannot be undone.')) {
    try { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(OLD_SAVE_KEY); } catch (e) { /* ignore */ }
    location.reload();
  }
});

const muteBtn = $('mute');
function refreshMute() { muteBtn.textContent = Snd.isMuted() ? 'Sound off' : 'Sound on'; }
muteBtn.addEventListener('click', (e) => { Snd.init(); Snd.setMuted(!Snd.isMuted()); refreshMute(); e.stopPropagation(); });
refreshMute();
const musicBtn = $('musicBtn'), musicVol = $('musicVol');
function refreshMusicUi() { musicBtn.textContent = Mus.isEnabled() ? 'Music on' : 'Music off'; musicVol.value = Math.round(Mus.getVolume() * 100); }
musicBtn.addEventListener('click', (e) => { Mus.setEnabled(!Mus.isEnabled()); refreshMusicUi(); e.stopPropagation(); });
musicVol.addEventListener('input', () => { Mus.setVolume(musicVol.value / 100); Mus.resume(); });
refreshMusicUi();
const onButton = (e) => !!(e.target && e.target.closest && e.target.closest('button, input'));   // clicks on buttons are not game input
window.addEventListener('pointerup', (e) => { if (G.mode === 'play' && G.mg) G.mg.pointer(e, 'up'); });
window.addEventListener('keydown', (e) => {
  Snd.init(); Mus.resume();
  if (G.mode === 'play' && G.mg) {
    if (/^[1-3]$/.test(e.key)) { if (!e.repeat) usePowerup(+e.key - 1); return; }
    G.mg.key(e, true); return;
  }
  if (e.key === 'Escape') { ['shop', 'collection', 'inventory', 'fishDetail', 'achievements', 'wardrobe'].forEach((id) => $(id).classList.add('hidden')); }
  if (G.mode === 'planner' && (e.key === 'g' || e.key === 'G')) setGallery(!galleryOn);
});
window.addEventListener('keyup', (e) => { if (G.mode === 'play' && G.mg && G.mg.key) G.mg.key(e, false); });
window.addEventListener('pointerdown', (e) => { Snd.init(); Mus.resume(); if (G.mode === 'play' && G.mg && !onButton(e)) G.mg.pointer(e, 'down'); });
window.addEventListener('pointermove', (e) => { if (G.mode === 'play' && G.mg) G.mg.pointer(e, 'move'); });

// optional hash for quick previews, e.g. index.html#night,gallery
const hash = (location.hash || '').replace('#', '').split(',');
const startSlot = SLOTS.find((s) => hash.includes(s)) || 'morning';
setSlot(startSlot, true);
if (hash.includes('gallery')) { setGallery(true); camPos.copy(camGallery.pos); camLook.copy(camGallery.look); }
loadSave();
applyCosmetics();
for (let i = 0; i < MAX_STRIKES; i++) { $('lanterns').appendChild(document.createElement('i')).className = 'lan'; $('deLanterns').appendChild(document.createElement('i')).className = 'lan'; }
refreshPlanner();
refreshPowerups();
showModeSelect();          // start by choosing Career or Chill
// sim() steps the game clock without drawing, for testing on slow machines
function sim(seconds) {
  const dt = 1 / 60;
  for (let i = 0; i < seconds * 60; i++) { tAcc += dt; updateGame(dt, tAcc); }
}
window.__game = { setSlot, setGallery, startRound, sim, G, S, FISH, RARITY, showSort, confirmSort, usePowerup, showInventory, fishValue, ITEMS, GEAR, setMode, endDay, quotaFor, endRound, checkMaster, refreshPlanner, ACH, checkAchievements, showAchievements, store, switchProfile, finishRun, retireRun, COSMETICS, applyCosmetics, careerPoints, freshProfile, serializeLive, COS, lanternMat, Mus, TRACKS, makeMusic };
frame();
})();
