'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type Shape = (u: number, v: number) => [number, number, number];
const TAU = Math.PI * 2;
/** One particle cloud, one shape per section. */
const shapes: Record<string, Shape> = {
  globe: (u, v) => { const a = u * TAU, b = Math.acos(2 * v - 1); return [2 * Math.sin(b) * Math.cos(a), 2 * Math.cos(b), 2 * Math.sin(b) * Math.sin(a)]; },
  pose: (u, v) => { const bones = [[0,1,0,-.4],[0,.8,-1.3,.1],[0,.8,1.3,1.4],[0,-.4,-.9,-2],[0,-.4,.9,-2],[0,1.5,0,2]]; const [x1,y1,x2,y2] = bones[Math.floor(u * 6) % 6]; return [x1 + (x2-x1)*v + Math.sin(u*997)*.06, y1 + (y2-y1)*v, Math.cos(u*613)*.12]; },
  wheel: (u, v) => { const a = u * TAU, b = v * TAU, r = 1.7 + .35 * Math.cos(b); return [r * Math.cos(a), r * Math.sin(a), .35 * Math.sin(b)]; },
  book: (u, v) => { const x = (u - .5) * 4.4; return [x, (v - .5) * 2.6, Math.sin(Math.abs(x) * 1.45) * .8 - .4]; },
  road: (u, v) => [(Math.floor(u * 5) - 2) * (.25 + v), 1 - v * 3, v * 3 - 2],
  scan: (u, v) => [(u - .5) * 3, (Math.floor(v * 9) - 4) * .42, Math.sin(u * 9) * .15],
  bars: (u, v) => { const i = Math.floor(u * 5); return [(i - 2) * .8 + ((u * 40) % 1) * .4, -1.8 + v * (1 + i * .6), 0]; },
  eye: (u, v) => { const x = (u - .5) * 5; return v < .7 ? [x, (v < .35 ? 1 : -1) * 1.4 * (1 - (x / 2.5) ** 2), 0] : [.7 * Math.cos(u * TAU), .7 * Math.sin(u * TAU), 0]; },
  wave: (u, v) => [(u - .5) * 8, Math.sin(u * 12) * Math.cos(v * 9) * .5 - 1, (v - .5) * 5],
};

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = innerWidth < 820 ? 1800 : 5000;
    const seeds = Array.from({ length: n }, () => [Math.random(), Math.random()]);
    const build = (s: Shape) => new Float32Array(seeds.flatMap(([u, v]) => s(u, v)));
    const targets = Object.fromEntries(Object.entries(shapes).map(([k, s]) => [k, build(s)]));
    const pos = targets.globe.slice();
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const colors = new Float32Array(seeds.flatMap((_, i) => new THREE.Color(i % 4 ? '#e8252f' : '#c9892b').toArray()));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: .025, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(geo, mat), scene = new THREE.Scene().add(points);
    const cam = new THREE.PerspectiveCamera(50, 1, .1, 50); cam.position.z = 6;
    let goal = 'globe', side = 0, mx = 0, my = 0, sx = 0, sy = 0, last = 0, frame = 0;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const d = (e.target as HTMLElement).dataset; goal = d.shape!; side = Number(d.side ?? 0); }
    }), { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('[data-shape]').forEach(el => io.observe(el));
    const size = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    addEventListener('resize', size); addEventListener('pointermove', move); size();
    const paint = () => {
      const light = document.documentElement.dataset.theme === 'light';
      mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      mat.opacity = light ? .55 : 1; mat.needsUpdate = true;
    };
    const themes = new MutationObserver(paint); themes.observe(document.documentElement, { attributes: true }); paint();
    const tick = (t: number) => {
      const to = targets[goal], dt = Math.min(t - last, 50); last = t;
      const k = still ? 1 : 1 - Math.exp(-dt / 320);
      sx += (mx - sx) * k; sy += (my - sy) * k;
      for (let i = 0; i < pos.length; i++) pos[i] += (to[i] - pos[i]) * k;
      geo.attributes.position.needsUpdate = true;
      points.position.x += ((innerWidth < 820 ? 0 : side * 2) - points.position.x) * k;
      if (!still) { points.rotation.y = Math.sin(t / 4000) * .5 + sx; points.rotation.x = sy * .5; }
      renderer.render(scene, cam);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); io.disconnect(); themes.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', move); geo.dispose(); mat.dispose(); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="scene" aria-hidden />;
}
