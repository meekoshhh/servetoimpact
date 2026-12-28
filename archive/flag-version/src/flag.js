import * as THREE from 'three';
import { createCloth, LEN, TALL, NX, NY } from './cloth.js';

const FOV = 28, SPLIT = 4, MX = NX * SPLIT, MY = NY * SPLIT; // drawn finer than it is simulated
const mix = (a, b, t) => a + (b - a) * t;
const SUN = new THREE.Vector3(0.62, 0.66, 0.5).normalize();

const noise = `
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<5;i++){ s += a*noise(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= .5; } return s; }`;

// a clear afternoon sky with thin high cloud, out of focus behind the flag
function createSky() {
  return new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `${noise} varying vec3 d;
    void main(){
      vec3 v = normalize(d); float up = v.y;
      vec3 c = mix(vec3(.10,.30,.47), vec3(.010,.095,.30), smoothstep(-.16,.34,up));
      c = mix(vec3(.13,.13,.11), c, smoothstep(-.6,-.35,up)); // ground, only ever seen in reflections
      vec2 q = v.xy/(abs(v.z)+.35);
      q = mat2(.94,-.34,.34,.94)*q;
      float n = fbm(q*vec2(1.3,5.) + vec2(3.1,1.7) + fbm(q*vec2(1.5,3.)+9.)*1.1);
      float wisp = smoothstep(.50,.88,n)*smoothstep(.35,.7,fbm(q*1.4+4.));
      c = mix(c, vec3(.82,.86,.90), wisp*.8);
      c += vec3(1.,.9,.7)*pow(max(dot(v,vec3(${SUN.toArray().map((n) => n.toFixed(4))})),0.),40.)*2.;
      gl_FragColor = vec4(c + (hash(gl_FragCoord.xy)-.5)/200.,1.);
    }`,
  }));
}

// woven threads as a small repeating bump map
function createWeave() {
  const N = 128, T = 16, px = new Uint8Array(N * N * 4), hgt = new Float32Array(N * N);
  const vary = Array.from({ length: (N / T) * 2 }, (_, i) => 0.85 + 0.15 * Math.sin(i * 12.9898));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const cx = Math.floor(x / T), cy = Math.floor(y / T), over = (cx + cy) % 2;
    const u = ((x % T) + 0.5) / T - 0.5, v = ((y % T) + 0.5) / T - 0.5;
    const [across, along] = over ? [u, v] : [v, u];
    hgt[y * N + x] = Math.sqrt(Math.max(0, 1 - 4 * across * across)) * (0.55 + 0.45 * Math.cos(along * Math.PI)) * vary[over ? cx : cy + N / T];
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const h = (i, j) => hgt[((j + N) % N) * N + ((i + N) % N)];
    const n = new THREE.Vector3((h(x - 1, y) - h(x + 1, y)) * 2.2, (h(x, y - 1) - h(x, y + 1)) * 2.2, 1).normalize();
    px.set([n.x * 127 + 128, n.y * 127 + 128, n.z * 127 + 128, hgt[y * N + x] * 255], (y * N + x) * 4);
  }
  const tex = new THREE.DataTexture(px, N, N);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true; tex.anisotropy = 8; tex.needsUpdate = true;
  tex.repeat.set((LEN * 170) / 8, (TALL * 170) / 8); // 170 threads per unit
  return tex;
}

function createFabric() {
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, normalMap: createWeave(), normalScale: new THREE.Vector2(0.55, 0.55) });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fold; varying float vFold; varying vec2 cloth;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFold = fold; cloth = uv*vec2(5.,3.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vFold; varying vec2 cloth;
      ${noise}
      float band(float x, float at, float w){ float a = fwidth(x); return smoothstep(w+a, w, abs(x-at)); }
      float stitch(float across, float along, float at){ // thread in the cloth's own colour
        float f = abs(fract(along*14.)-.5); return band(across, at, .0045)*smoothstep(.40,.34,f); }`)
      .replace('#include <map_fragment>', `
      float sy = cloth.y - 1.5, ex = 5. - cloth.x, ey = min(cloth.y, 3.-cloth.y);
      vec3 dye = mix(vec3(.57,.003,.030), vec3(.0005,.012,.30), smoothstep(-fwidth(sy)*.5, fwidth(sy)*.5, sy));
      float header = 1. - smoothstep(.0, fwidth(cloth.x), cloth.x-.13);
      dye = mix(dye, vec3(.66,.64,.58), header); // canvas strip at the pole
      dye *= .93 + .12*noise(cloth*vec2(3.,2.));   // sun and washing
      dye *= .97 + .06*noise(cloth*vec2(6.,140.))*smoothstep(.01,.003,fwidth(cloth.y));
      // folded seam and hems: a second layer of cloth, a shadow line, rows of stitching
      float seam = band(sy, .035, .035);
      dye *= 1. - .10*seam - .38*band(sy, 0., .004) - .16*band(sy, .07, .004);
      float hem = max(1.-smoothstep(.0,.004,ex-.09), 1.-smoothstep(.0,.004,ey-.06));
      dye *= 1. - .12*hem*(1.-header);
      float sew = stitch(sy,cloth.x,.018) + stitch(sy,cloth.x,.054) + stitch(ey,cloth.x,.05) + stitch(ex,cloth.y,.08) + stitch(ex,cloth.y,.045) + stitch(cloth.x,cloth.y,.115);
      dye = mix(dye, dye*1.5+.012, min(sew,1.)*.8);
      diffuseColor.rgb = dye;`)
      .replace('#include <normal_fragment_maps>', `
      vec2 bump = normalScale * smoothstep(.014, .004, fwidth(cloth.x) + fwidth(cloth.y)); // no weave when too far to see it
      ${THREE.ShaderChunk.normal_fragment_maps.replaceAll('normalScale', 'bump')}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      float side = faceDirection;
      // sunlight glowing through the weave, then light lost inside folds
      vec3 sunV = normalize((viewMatrix*vec4(${SUN.toArray().map((n) => n.toFixed(4))},0.)).xyz);
      reflectedLight.directDiffuse += pow(diffuseColor.rgb, vec3(.86))*(.10 + .55*max(-dot(nonPerturbedNormal,sunV),0.))*(1.-.5*header);
      float shut = 1. - clamp(vFold*side, 0., .62);
      reflectedLight.indirectDiffuse *= shut; reflectedLight.indirectSpecular *= shut; reflectedLight.directDiffuse *= mix(1., shut, .45);`);
  };
  return mat;
}

/** Smooth, finer copy of the simulated cloth (cubic B-spline), with its slopes and how deep in a fold each point sits. */
function createSurface(cloth) {
  const R = MX + 1, S = NX + 1, n = R * (MY + 1), geo = new THREE.BufferGeometry();
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), F = new Float32Array(n), uv = new Float32Array(n * 2), index = [];
  for (let j = 0, i = 0; j <= MY; j++) for (let k = 0; k <= MX; k++, i++) {
    uv.set([k / MX, j / MY], i * 2);
    if (k < MX && j < MY) index.push(i, i + 1, i + R, i + 1, i + R + 1, i + R);
  }
  geo.setIndex(index);
  for (const [name, arr, size] of [['position', P, 3], ['normal', N, 3], ['fold', F, 1], ['uv', uv, 2]]) geo.setAttribute(name, new THREE.BufferAttribute(arr, size));
  const w = [], dw = [];
  for (let s = 0; s < SPLIT; s++) {
    const t = s / SPLIT, q = 1 - t;
    w.push([(q * q * q) / 6, (3 * t * t * t - 6 * t * t + 4) / 6, (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6, (t * t * t) / 6]);
    dw.push([(-q * q) / 2, (3 * t * t - 4 * t) / 2, (-3 * t * t + 2 * t + 1) / 2, (t * t) / 2]);
  }
  const src = new Float32Array(S * (NY + 1) * 4), rows = new Float32Array(R * (NY + 1) * 4), slopes = new Float32Array(R * (NY + 1) * 3);
  const clamp = (v, hi) => (v < 0 ? 0 : v > hi ? hi : v);

  function update() {
    const { pos, nrm } = cloth;
    cloth.normals();
    for (let j = 0, i = 0; j <= NY; j++) for (let k = 0; k <= NX; k++, i++) {
      let fold = 0;
      for (const r of [2, 5]) { // are the neighbours, near and far, in front of this point?
        const l = (j * S + clamp(k - r, NX)) * 3, m = (j * S + clamp(k + r, NX)) * 3, d = (clamp(j - r, NY) * S + k) * 3, u = (clamp(j + r, NY) * S + k) * 3;
        for (let c = 0; c < 3; c++) fold += (((pos[l + c] + pos[m + c] + pos[d + c] + pos[u + c]) / 4 - pos[i * 3 + c]) * nrm[i * 3 + c] * 7) / r;
      }
      src[i * 4] = pos[i * 3]; src[i * 4 + 1] = pos[i * 3 + 1]; src[i * 4 + 2] = pos[i * 3 + 2]; src[i * 4 + 3] = fold;
    }
    for (let j = 0; j <= NY; j++) for (let k = 0; k <= MX; k++) {
      const cell = Math.min(NX, Math.floor(k / SPLIT)), s = k % SPLIT, o = (j * R + k) * 4, e = (j * R + k) * 3;
      for (let c = 0; c < 4; c++) {
        let v = 0, d = 0;
        for (let g = 0; g < 4; g++) {
          const at = cell + g - 1, x = src[(j * S + clamp(at, NX)) * 4 + c];
          // past an edge, carry on in a straight line so the cloth keeps its full size
          const y = at < 0 ? 2 * x - src[(j * S + 1) * 4 + c] : at > NX ? x + (at - NX) * (x - src[(j * S + NX - 1) * 4 + c]) : x;
          v += w[s][g] * y; d += dw[s][g] * y;
        }
        rows[o + c] = v; if (c < 3) slopes[e + c] = d;
      }
    }
    for (let j = 0, i = 0; j <= MY; j++) {
      const cell = Math.min(NY, Math.floor(j / SPLIT)), s = j % SPLIT;
      for (let k = 0; k <= MX; k++, i++) {
        let x = 0, y = 0, z = 0, f = 0, ax = 0, ay = 0, az = 0, bx = 0, by = 0, bz = 0;
        for (let g = 0; g < 4; g++) {
          const at = cell + g - 1, e = clamp(at, NY), o = (e * R + k) * 4, q = (e * R + k) * 3, over = at < 0 ? -1 : at > NY ? at - NY : 0;
          const inner = ((at < 0 ? 1 : NY - 1) * R + k) * 4, a = over ? Math.abs(over) : 0, W = w[s][g], D = dw[s][g];
          const X = rows[o] + a * (rows[o] - rows[inner]) * (over ? 1 : 0), Y = rows[o + 1] + a * (rows[o + 1] - rows[inner + 1]) * (over ? 1 : 0), Z = rows[o + 2] + a * (rows[o + 2] - rows[inner + 2]) * (over ? 1 : 0);
          x += W * X; y += W * Y; z += W * Z; f += W * rows[o + 3];
          ax += W * slopes[q]; ay += W * slopes[q + 1]; az += W * slopes[q + 2];
          bx += D * X; by += D * Y; bz += D * Z;
        }
        const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, m = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; F[i] = f;
        N[i * 3] = nx * m; N[i * 3 + 1] = ny * m; N[i * 3 + 2] = nz * m;
      }
    }
    for (const name of ['position', 'normal', 'fold']) geo.attributes[name].needsUpdate = true;
  }
  const at = (u, v, out) => out.fromArray(P, (Math.round(v * MY) * R + Math.round(u * MX)) * 3);
  return { geo, update, at };
}

function createPole() {
  const pole = new THREE.Group(), metal = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 0.85, roughness: 0.38 });
  const add = (geo, mat, x, y) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, 0); m.castShadow = m.receiveShadow = true; pole.add(m); };
  add(new THREE.CylinderGeometry(0.062, 0.085, 24, 32), metal, -0.17, TALL + 0.42 - 12);
  add(new THREE.SphereGeometry(0.12, 32, 24), new THREE.MeshStandardMaterial({ color: 0xb98a2e, metalness: 1, roughness: 0.3 }), -0.17, TALL + 0.52);
  const rope = new THREE.MeshStandardMaterial({ color: 0xd8d2c2, roughness: 1 });
  add(new THREE.CylinderGeometry(0.013, 0.013, 24, 8), rope, -0.055, TALL + 0.3 - 12);
  for (let i = 0; i <= 4; i++) add(new THREE.TorusGeometry(0.04, 0.01, 8, 20), metal, -0.02, i * 0.75);
  return pole;
}

/** A Haitian flag flying from a pole. Throws if WebGL is unavailable. */
export function createFlag(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 300);
  // painted once, then reused as the backdrop and as the light it gives off
  const sky = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType });
  new THREE.CubeCamera(1, 200, sky).update(renderer, new THREE.Scene().add(createSky()));
  scene.background = sky.texture;
  scene.environment = new THREE.PMREMGenerator(renderer).fromCubemap(sky.texture).texture;
  scene.environmentIntensity = 1.7;
  const sun = new THREE.DirectionalLight(0xffecd0, 4.6);
  sun.position.copy(SUN).multiplyScalar(12).add(new THREE.Vector3(2.3, 1.2, 0));
  sun.target.position.set(2.3, 1.2, 0);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 5, far: 20 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0006; sun.shadow.radius = 3;

  const cloth = createCloth(), surface = createSurface(cloth);
  for (let i = 0; i < 180; i++) cloth.step(); // already flying when the page opens
  surface.update();
  const flag = new THREE.Mesh(surface.geo, createFabric());
  flag.castShadow = flag.receiveShadow = true; flag.frustumCulled = false;
  scene.add(createPole(), flag, sun, sun.target);

  let last = null, owed = 0;
  const spot = new THREE.Vector3(), follow = new THREE.Vector3(), target = new THREE.Vector3(), wide = new THREE.Vector3();
  surface.at(0.5, 0.5, follow);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  /** near: 0 shows the whole flag, 1 fills the screen with cloth around the point (u, v). time null = hold still. */
  function render({ near, u, v }, time) {
    if (time !== null) {
      owed = Math.min(owed + (last === null ? 0 : time - last) * 60, 1.9); // one step a frame at most: a slow device slows the wind, not the page
      last = time;
      if (owed >= 1) { owed--; cloth.step(); surface.update(); }
    }
    follow.lerp(surface.at(u, v, spot), time === null ? 1 : 0.06); // drift with the cloth
    const tall = camera.aspect < 1;
    const seen = tall ? 9.4 : Math.max(5.1, 8.4 / camera.aspect); // height of the view, whole flag
    if (tall) wide.set(2.05, 0.15, 0); else wide.set(seen * camera.aspect * (0.5 - 0.44), 0.6, 0);
    const height = seen * (1.25 / seen) ** near, out = height / 2 / Math.tan((FOV * Math.PI) / 360);
    const pan = Math.min(1, near * 1.15), ease = pan * pan * (3 - 2 * pan);
    target.lerpVectors(wide, follow, ease);
    const yaw = mix(-0.3, 0.05, ease), pitch = mix(-0.16, 0, ease);
    camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * out, target.y + Math.sin(pitch) * out, target.z + Math.cos(yaw) * Math.cos(pitch) * out);
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  resize();
  return { resize, render };
}
