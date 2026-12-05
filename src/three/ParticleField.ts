import * as THREE from "three";

/**
 * "Noise to structure": a cloud of scattered fragments that assembles into an
 * ordered lattice (stacked tables) as `progress` goes 0 → 1.
 * One THREE.Points draw call, morph done in the vertex shader.
 */

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uIntro;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aScatter;
  attribute vec3 aGrid;
  attribute float aDelay;
  attribute float aAccent;
  attribute float aSeed;
  varying float vAccent;
  varying float vAlpha;

  void main() {
    float p = smoothstep(aDelay, aDelay + 0.45, uProgress);
    p = p * p * (3.0 - 2.0 * p);

    // drifting scatter state
    vec3 drift = vec3(
      sin(uTime * 0.35 + aSeed * 6.2831) * 0.35,
      cos(uTime * 0.28 + aSeed * 12.566) * 0.35,
      sin(uTime * 0.22 + aSeed * 3.1415) * 0.35
    );
    vec3 scatter = aScatter + drift;

    // a gentle "breathing" on the lattice so it never looks frozen
    vec3 grid = aGrid + vec3(0.0, sin(uTime * 1.2 + aGrid.x * 1.3 + aGrid.z) * 0.03, 0.0);

    vec3 pos = mix(scatter, grid, p);
    // intro: fly in from far away
    pos *= mix(3.5, 1.0, uIntro);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * mix(1.25, 0.9, p) * (1.0 + aAccent * 0.6);
    gl_PointSize = size * uPixelRatio * (9.0 / -mv.z);

    vAccent = aAccent;
    vAlpha = mix(0.55, 0.9, p) * uIntro;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uAccent;
  varying float vAccent;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    // rounded square
    vec2 q = abs(c) - vec2(0.28);
    float d = length(max(q, 0.0)) - 0.12;
    float a = 1.0 - smoothstep(0.0, 0.06, d);
    if (a < 0.01) discard;
    vec3 col = mix(uBase, uAccent, vAccent);
    gl_FragColor = vec4(col, a * vAlpha * mix(0.75, 1.0, vAccent));
  }
`;

export type FieldOptions = { count: number; reducedMotion: boolean };

export class ParticleField {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private group = new THREE.Group();
  private material: THREE.ShaderMaterial;
  private raf = 0;
  private clock = new THREE.Clock();
  private target = { x: 0, y: 0 };
  private current = { x: 0, y: 0 };
  private progress = 0;
  private visible = true;
  private reduced: boolean;

  constructor(private canvas: HTMLCanvasElement, opts: FieldOptions) {
    this.reduced = opts.reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    this.camera.position.set(0, 0, 11);

    const { geometry } = buildGeometry(opts.count);
    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uIntro: { value: this.reduced ? 1 : 0 },
        uSize: { value: 2.6 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uBase: { value: new THREE.Color("#ecebe6") },
        uAccent: { value: new THREE.Color("#c8ff4d") },
      },
    });
    const points = new THREE.Points(geometry, this.material);
    this.group.add(points);
    this.group.rotation.set(0.42, -0.62, 0);
    this.scene.add(this.group);

    this.resize();
    window.addEventListener("resize", this.resize);
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.loop();
  }

  get introUniform() {
    return this.material.uniforms.uIntro;
  }

  setProgress(p: number) {
    this.progress = Math.min(1, Math.max(0, p));
  }

  setVisible(v: boolean) {
    if (v === this.visible) return;
    this.visible = v;
    if (v) this.loop();
    else cancelAnimationFrame(this.raf);
  }

  private onPointer = (e: PointerEvent) => {
    this.target.x = (e.clientX / window.innerWidth - 0.5) * 2;
    this.target.y = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  private resize = () => {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the structure inside narrow (portrait) screens
    this.camera.position.z = w / h < 0.8 ? 17 : w / h < 1.2 ? 13 : 11;
    this.camera.updateProjectionMatrix();
  };

  private loop = () => {
    if (!this.visible) return;
    this.raf = requestAnimationFrame(this.loop);
    const t = this.reduced ? 0 : this.clock.getElapsedTime();
    const u = this.material.uniforms;
    u.uTime.value = t;
    // ease toward scroll progress
    u.uProgress.value += (this.progress - u.uProgress.value) * 0.08;

    this.current.x += (this.target.x - this.current.x) * 0.04;
    this.current.y += (this.target.y - this.current.y) * 0.04;
    const spin = this.reduced ? 0 : t * 0.04;
    this.group.rotation.y = -0.62 + spin + this.current.x * 0.25 + u.uProgress.value * 0.5;
    this.group.rotation.x = 0.42 + this.current.y * 0.12 - u.uProgress.value * 0.1;
    // move the structure to the right on wide screens so text has room
    const wide = this.camera.aspect > 1.2;
    this.group.position.x = wide ? 2.4 - u.uProgress.value * 1.2 : 0;
    this.group.position.y = wide ? 0 : -1.2 + u.uProgress.value * 0.6;

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.resize);
    window.removeEventListener("pointermove", this.onPointer);
    this.renderer.dispose();
  }
}

function buildGeometry(count: number) {
  // Lattice: square layers ("tables") stacked with a gap.
  const side = Math.round(Math.sqrt(count / 9));
  const layers = Math.ceil(count / (side * side));
  const n = side * side * layers;
  const spacing = 0.17;
  const layerGap = 0.42;

  const scatter = new Float32Array(n * 3);
  const grid = new Float32Array(n * 3);
  const delay = new Float32Array(n);
  const accent = new Float32Array(n);
  const seed = new Float32Array(n);

  const rand = mulberry32(7);
  let i = 0;
  for (let l = 0; l < layers; l++) {
    for (let r = 0; r < side; r++) {
      for (let c = 0; c < side; c++, i++) {
        const gx = (c - (side - 1) / 2) * spacing;
        const gz = (r - (side - 1) / 2) * spacing;
        const gy = (l - (layers - 1) / 2) * layerGap;
        grid.set([gx, gy, gz], i * 3);

        // scatter: a wide, flattened cloud with denser core
        const rad = Math.pow(rand(), 0.6) * 6.5;
        const th = rand() * Math.PI * 2;
        const ph = Math.acos(2 * rand() - 1);
        scatter.set(
          [rad * Math.sin(ph) * Math.cos(th) * 1.25, rad * Math.cos(ph) * 0.6, rad * Math.sin(ph) * Math.sin(th)],
          i * 3,
        );

        // records assemble layer by layer, bottom first, with jitter
        delay[i] = (l / layers) * 0.45 + rand() * 0.12;
        // highlighted "selected" records: one column per layer + sparse noise
        const col = c === Math.floor(side * 0.62) || (r === Math.floor(side * 0.3) && l % 3 === 0);
        accent[i] = col || rand() < 0.015 ? 1 : 0;
        seed[i] = rand();
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  // "position" is required by three for bounds; use the grid.
  geometry.setAttribute("position", new THREE.BufferAttribute(grid.slice(), 3));
  geometry.setAttribute("aGrid", new THREE.BufferAttribute(grid, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aDelay", new THREE.BufferAttribute(delay, 1));
  geometry.setAttribute("aAccent", new THREE.BufferAttribute(accent, 1));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
  return { geometry, count: n };
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
