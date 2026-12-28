import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

const INK = '#141003';
const breathe = () => new Promise((r) => setTimeout(r)); // lets the page draw a frame between the slow steps

// Studio lights that the glass reflects.
function studio(renderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color('#0d0800');
  for (const [x, y, z, w, h, power, tint] of [[-5, 4, 4, 3, 6, 9, '#fff0cf'], [6, 2, 3, 1.4, 7, 12, '#ffd27a'], [0, 7, -2, 8, 2, 5, '#ffb84a'], [0, -5, 3, 9, 1, 2.5, '#ff7a00'], [-6, -1, -4, 2, 6, 4, '#ff9d2e']]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.02).texture;
  pmrem.dispose();
  return map;
}

function halo() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, 'rgba(255,205,110,.55)');
  r.addColorStop(0.25, 'rgba(255,150,20,.34)');
  r.addColorStop(0.6, 'rgba(255,110,0,.08)');
  r.addColorStop(1, 'rgba(255,120,0,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

// The logo as a lit block of amber glass on a plinth. render(zoom 0-1, turn) flies into the light at its centre.
export async function createTrophy(canvas, signal) {
  const logo = await fetch('/logo.svg').then((r) => r.text());
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  signal.addEventListener('abort', () => { renderer.dispose(); renderer.forceContextLoss(); }); // browsers allow only a few 3D canvases at once
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  await breathe();
  scene.environment = studio(renderer);
  await breathe();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 60);

  // Real refraction of a hollow shape goes black, so the light inside the amber is painted in: bright near the centre, deep orange at the tips, with streaks.
  const glass = new THREE.MeshPhysicalMaterial({ color: '#b34a00', roughness: 0.14, metalness: 0.7, clearcoat: 0.7, clearcoatRoughness: 0.05, envMapIntensity: 0.4 });
  glass.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <emissivemap_fragment>', `
      vec3 q = vAt * vec3(5.0, 2.2, 5.0);
      float streak = sin(q.x * 2.1 + sin(q.y * 3.1 + q.x) * 1.4 + q.z * 2.0) * sin(q.y * 4.3 - q.x * 1.7 + q.z * 3.0);
      float near = exp(-length(vAt.xy - vec2(0.0, -0.1)) * 0.8);
      float edge = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.0);
      totalEmissiveRadiance += mix(vec3(0.17, 0.028, 0.0), vec3(1.0, 0.55, 0.025), clamp(near * 1.45 + streak * 0.2 - 0.12, 0.0, 1.0)) * (1.0 - edge * 0.7);`);
  };
  const S = 1 / 190, mark = new THREE.Group();
  const add = (geometry, material, z) => {
    geometry.translate(-300, -335, z);
    geometry.scale(S, S, S);
    geometry.rotateX(Math.PI); // SVG y points down; turning keeps the front faces outward, mirroring would not
    const m = new THREE.Mesh(geometry, material);
    mark.add(m);
    return m;
  };
  for (const path of new SVGLoader().parse(logo).paths) for (const shape of path.toShapes()) {
    add(new THREE.ExtrudeGeometry(shape, { depth: 96, bevelThickness: 13, bevelSize: 9, bevelOffset: -1, bevelSegments: 3, curveSegments: 40 }), glass, -48);
    for (const hole of shape.holes) add(new THREE.ShapeGeometry(new THREE.Shape(hole.getPoints(40))), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff3cf').multiplyScalar(1.2), side: THREE.DoubleSide }), 20);
  }
  await breathe();
  mark.position.y = 0.62;
  scene.add(mark);

  const heart = new THREE.Vector3(0, 0.42, 0);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.position.set(0, 0.45, -0.3);
  glow.scale.setScalar(7);
  const bloom = glow.clone();
  bloom.position.z = 0.6;
  bloom.scale.setScalar(3.4);
  scene.add(glow, bloom);
  const lamp = new THREE.PointLight('#ffb52e', 9, 14, 1.8);
  lamp.position.set(0, 0.2, 1.1);
  scene.add(lamp);

  const metal = new THREE.MeshStandardMaterial({ color: '#6b4a1c', metalness: 0.95, roughness: 0.28 });
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.62, 0.42, 4, 1), metal);
  foot.position.y = -1.27;
  foot.rotation.y = Math.PI / 4;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 9, 2.6), new THREE.MeshStandardMaterial({ color: '#241d10', roughness: 0.55 }));
  plinth.position.y = -5.98;
  scene.add(foot, plinth);

  await renderer.compileAsync(scene, camera);

  let w = 0, h = 0;
  const from = new THREE.Vector3(), look = new THREE.Vector3();
  return {
    render(zoom, turn) {
      if (signal.aborted) return;
      const { clientWidth: cw, clientHeight: ch } = canvas;
      if (!cw || !ch) return;
      if (cw !== w || ch !== h) {
        w = cw; h = ch;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      mark.rotation.y = turn * (1 - zoom);
      const far = Math.max(10.2, 9.4 / camera.aspect);
      from.set(0, 0.7, far).lerp(heart.clone().setZ(0.5), zoom);
      look.set(0, 0.28, 0).lerp(heart, Math.min(1, zoom * 1.6));
      camera.position.copy(from);
      camera.lookAt(look);
      renderer.render(scene, camera);
    },
  };
}
