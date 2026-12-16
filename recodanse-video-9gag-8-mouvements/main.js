import * as THREE from "./vendor/three.module.js";
import { POSES, DUREE_TOTALE } from "./poses.js";

const D = (d) => (d * Math.PI) / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const lerpV = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

// ---------- Scène ----------
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101418);
scene.fog = new THREE.Fog(0x101418, 6, 14);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
let camYaw = 0.0, camPitch = 0.32, camDist = 3.4;
function placeCamera() {
  const y = 1.15 + Math.sin(camPitch) * camDist;
  const r = Math.cos(camPitch) * camDist;
  camera.position.set(Math.sin(camYaw) * r, y, Math.cos(camYaw) * r);
  camera.lookAt(0, 0.95, 0);
}
placeCamera();

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== w * renderer.getPixelRatio() || canvas.height !== h * renderer.getPixelRatio()) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

// ---------- Lumières ----------
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x1a1d22, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(2.5, 4, 3);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = key.shadow.camera.bottom = -2;
key.shadow.camera.right = key.shadow.camera.top = 2;
scene.add(key);
const fill = new THREE.DirectionalLight(0x88aaff, 0.5);
fill.position.set(-3, 2, -2);
scene.add(fill);

// ---------- Sol ----------
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(6, 48),
  new THREE.MeshStandardMaterial({ color: 0x1d232b, roughness: 0.9 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);
const grid = new THREE.PolarGridHelper(2.2, 12, 6, 48, 0x2c3540, 0x232a33);
grid.position.y = 0.001;
scene.add(grid);

// ---------- Squelette ----------
// Proportions inspirées du rig du dépôt de référence (HIP_Y ≈ 0.88 m, segments qui pendent selon -y).
const BONE = new THREE.MeshStandardMaterial({ color: 0x9fb4c8, roughness: 0.45, metalness: 0.15 });
const JOINT = new THREE.MeshStandardMaterial({ color: 0xe8f0f8, roughness: 0.3, metalness: 0.2 });
const BONE_R = 0.028, JOINT_R = 0.045;

function limb(parent, offset, len) {
  const g = new THREE.Group();
  g.position.set(...offset);
  parent.add(g);
  const geo = new THREE.CylinderGeometry(BONE_R, BONE_R * 0.8, len, 10);
  geo.translate(0, -len / 2, 0);
  const mesh = new THREE.Mesh(geo, BONE);
  mesh.castShadow = true;
  g.add(mesh);
  return g;
}
function ball(parent, offset, r = JOINT_R) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), JOINT);
  s.position.set(...offset);
  s.castShadow = true;
  parent.add(s);
  return s;
}

const root = new THREE.Group();
scene.add(root);

const pelvis = new THREE.Group();
root.add(pelvis);
ball(pelvis, [0, 0, 0], 0.075);

const chest = limb(pelvis, [0, 0.10, 0], 0.26);
ball(chest, [0, 0, 0]);
const head = new THREE.Group();
head.position.set(0, 0.30, 0);
chest.add(head);
{
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), JOINT);
  skull.position.y = 0.10;
  skull.castShadow = true;
  head.add(skull);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 8), JOINT);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.09, 0.12);
  head.add(nose);
}
ball(chest, [0, 0.30, 0], 0.05);

// Bras : épaule dans le repère poitrine, segments le long de -y (comme ARM_JOINTS du dépôt de référence).
function buildArm(side) { // side = +1 image droite (x > 0), -1 image gauche
  const sh = new THREE.Group();
  sh.position.set(side * 0.21, 0.24, 0);
  chest.add(sh);
  ball(sh, [0, 0, 0]);
  const upper = limb(sh, [0, -0.02, 0], 0.26);
  const elbow = new THREE.Group();
  elbow.position.set(0, -0.26, 0);
  upper.add(elbow);
  ball(elbow, [0, 0, 0], 0.038);
  const fore = limb(elbow, [0, -0.01, 0], 0.24);
  const hand = new THREE.Group();
  hand.position.set(0, -0.24, 0);
  fore.add(hand);
  ball(hand, [0, -0.02, 0], 0.045);
  return { sh, elbow };
}
const armL = buildArm(-1); // jambe/bras "gauche" = côté gauche de l'image (x < 0)
const armR = buildArm(1);

// Jambes : hanche dans le repère bassin, cuisse le long de -y.
function buildLeg(side) {
  const hip = new THREE.Group();
  hip.position.set(side * 0.095, -0.06, 0);
  pelvis.add(hip);
  ball(hip, [0, 0, 0], 0.05);
  const thigh = limb(hip, [0, -0.02, 0], 0.42);
  const knee = new THREE.Group();
  knee.position.set(0, -0.42, 0);
  thigh.add(knee);
  ball(knee, [0, 0, 0], 0.042);
  const shin = limb(knee, [0, -0.01, 0], 0.40);
  const ankle = new THREE.Group();
  ankle.position.set(0, -0.40, 0);
  shin.add(ankle);
  ball(ankle, [0, 0, 0], 0.035);
  const foot = new THREE.Group();
  foot.position.set(0, -0.03, 0);
  ankle.add(foot);
  const shoeGeo = new THREE.BoxGeometry(0.09, 0.06, 0.24);
  shoeGeo.translate(0, -0.03, 0.10);
  const shoe = new THREE.Mesh(shoeGeo, BONE);
  shoe.castShadow = true;
  foot.add(shoe);
  return { hip, knee, ankle };
}
const legL = buildLeg(-1);
const legR = buildLeg(1);

// ---------- Application d'une pose ----------
function applyPose(p) {
  root.position.set(...p.pelvisPos);
  pelvis.rotation.set(D(p.pelvisRot[0]), D(p.pelvisRot[1]), D(p.pelvisRot[2]));
  chest.rotation.set(D(p.chestRot[0]), D(p.chestRot[1]), D(p.chestRot[2]));
  head.rotation.set(D(p.headRot[0]), D(p.headRot[1]), D(p.headRot[2]));
  for (const [leg, side] of [[p.legL, -1], [p.legR, 1]]) {
    const rig = side < 0 ? legL : legR;
    rig.hip.rotation.set(-D(leg.hipFlex), 0, -side * D(leg.hipAbd));
    rig.knee.rotation.x = D(leg.knee);
    rig.ankle.rotation.x = -D(leg.ankle) * 0.4;
    rig.ankle.parent.children; // pied : la pointe se règle sur le groupe pied
    const foot = rig.ankle.children.find((c) => c.type === "Group");
    if (foot) foot.rotation.x = D(leg.ankle);
  }
  for (const [arm, side] of [[p.armL, -1], [p.armR, 1]]) {
    const rig = side < 0 ? armL : armR;
    rig.sh.rotation.set(-D(arm.shFlex), 0, -side * D(arm.shAbd));
    rig.elbow.rotation.x = -D(arm.elbow);
  }
}

function samplePose(tSec) {
  const n = POSES.length;
  const seg = Math.min(n - 1, Math.floor(tSec));
  const frac = smooth(Math.min(1, tSec - seg));
  const a = POSES[seg], b = POSES[(seg + 1) % n];
  return {
    pelvisPos: lerpV(a.pelvisPos, b.pelvisPos, frac),
    pelvisRot: lerpV(a.pelvisRot, b.pelvisRot, frac),
    chestRot: lerpV(a.chestRot, b.chestRot, frac),
    headRot: lerpV(a.headRot, b.headRot, frac),
    legL: mixLimb(a.legL, b.legL, frac),
    legR: mixLimb(a.legR, b.legR, frac),
    armL: mixLimb(a.armL, b.armL, frac),
    armR: mixLimb(a.armR, b.armR, frac),
  };
}
function mixLimb(a, b, t) {
  const out = {};
  for (const k of Object.keys(a)) out[k] = lerp(a[k], b[k], t);
  return out;
}

// ---------- Lecture ----------
let playing = true;
let t0 = performance.now();
const DUR = DUREE_TOTALE * 1000;

const badge = document.getElementById("seconde");
const label = document.getElementById("pose-label");
const bar = document.getElementById("bar");
const thumbs = Array.from(document.querySelectorAll("#filmstrip img"));

function tick(now) {
  resize();
  const tSec = playing ? ((now - t0) % DUR) / 1000 : lastT;
  lastT = tSec;
  applyPose(samplePose(tSec));
  const seg = Math.floor(tSec) % POSES.length;
  badge.textContent = `Seconde ${seg + 1} / ${DUREE_TOTALE}`;
  label.textContent = POSES[seg].label;
  bar.style.width = `${(tSec / DUREE_TOTALE) * 100}%`;
  thumbs.forEach((img, i) => img.classList.toggle("active", i === seg));
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
let lastT = 0;
requestAnimationFrame(tick);

document.getElementById("playpause").addEventListener("click", (e) => {
  playing = !playing;
  if (playing) t0 = performance.now() - lastT * 1000;
  e.target.textContent = playing ? "⏸ Pause" : "▶ Lecture";
});

// Rotation de la caméra à la souris / au doigt.
let drag = null;
canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", (e) => {
  if (!drag) return;
  camYaw = drag.yaw - (e.clientX - drag.x) * 0.008;
  camPitch = Math.min(1.2, Math.max(0.05, drag.pitch + (e.clientY - drag.y) * 0.006));
  placeCamera();
});
canvas.addEventListener("pointerup", () => (drag = null));

window.addEventListener("resize", resize);
resize();
