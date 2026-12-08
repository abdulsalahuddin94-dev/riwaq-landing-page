import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The staff wristband as a live 3D model (public/models/riwaq-band.glb, built in Blender).
 * It spins slowly, leans toward the mouse, and can be dragged round. Until the model has loaded,
 * or if WebGL or the file is missing, the studio clip (band-spin.mp4) shows instead.
 * Under prefers-reduced-motion it does not spin or lean on its own; dragging still works.
 *
 * Click (or tap) the band: it spins round and settles facing you, and the Wi-Fi mark on its
 * screen is redrawn as "offline" in red. Click again to reconnect and let it spin on.
 * The screen is the mesh named "Screen" in the GLB (a canvas texture is drawn on it); older
 * models without it just shift the icon's glow from orange to red.
 */
const MODEL_URL = "/models/riwaq-band.glb";
const ORANGE = "#ff9a2e";
const RED = "#ff3b30";
const TAU = Math.PI * 2;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
/** Progress of a sub-phase [a, b] inside an overall 0..1 transition. */
const phase = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

type Link = "online" | "offline";

/**
 * Draws the band's screen: a Wi-Fi mark (dot + three arcs). `t` runs 0→1 through the change
 * to `link`: the old arcs wind back, the new ones are drawn on one by one, and for offline a
 * slash is drawn through. `time` drives the idle "broadcast" shimmer while online.
 */
export function drawScreen(
  ctx: CanvasRenderingContext2D,
  link: Link,
  t: number,
  time: number,
  view?: { w: number; h: number; m: DOMMatrix2DInit },
) {
  // `view` maps the screen as seen from the front (x right, y down) onto however the UVs lie.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#05070b";
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  if (view) ctx.setTransform(view.m);
  const w = view?.w ?? ctx.canvas.width;
  const h = view?.h ?? ctx.canvas.height;

  const s = Math.min(w, h);
  const cx = w / 2;
  const cy = h / 2 + s * 0.2;
  const radii = [0.17, 0.3, 0.43].map((r) => r * s);
  const line = s * 0.075;
  const start = -Math.PI * 0.75;
  const sweep = Math.PI * 0.5;

  const from: Link = link === "offline" ? "online" : "offline";
  const out = easeInOut(phase(t, 0, 0.3)); // old mark winds back
  const colour = t < 0.3 ? (from === "online" ? ORANGE : RED) : link === "online" ? ORANGE : RED;

  ctx.lineCap = "round";
  ctx.lineWidth = line;
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.shadowColor = colour;
  ctx.shadowBlur = s * 0.08;

  // Dot
  ctx.beginPath();
  ctx.arc(cx, cy, line * 0.75, 0, TAU);
  ctx.fill();

  radii.forEach((r, i) => {
    let p: number;
    if (t < 0.3) p = 1 - out; // erase all together, outer first feels the same at this size
    else p = easeInOut(phase(t, 0.3 + i * 0.14, 0.58 + i * 0.14));
    if (p <= 0.04) return; // too short to read as an arc
    let alpha = 1;
    if (link === "online" && t >= 1) {
      // Broadcast shimmer: each ring brightens in turn.
      const wave = (time * 1.4 - i * 0.35) % 1.6;
      alpha = 0.55 + 0.45 * Math.max(0, Math.sin(Math.min(wave, 1) * Math.PI));
    } else if (link === "offline" && t >= 0.3) {
      alpha = i === 0 ? 1 : 0.42; // offline: outer rings dim, as if signal lost
    }
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    const a0 = start + (sweep * (1 - p)) / 2;
    ctx.arc(cx, cy, r, a0, a0 + sweep * p);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  // Slash through the mark (drawn on when going offline, wound back when reconnecting).
  const slash = link === "offline" ? easeInOut(phase(t, 0.72, 1)) : from === "offline" ? 1 - out : 0;
  if (slash > 0.001) {
    const x0 = cx - s * 0.36;
    const y0 = cy - s * 0.5;
    const x1 = x0 + s * 0.72 * slash;
    const y1 = y0 + s * 0.62 * slash;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#05070b";
    ctx.lineWidth = line * 2.2; // cut a gap through the arcs
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    ctx.strokeStyle = RED;
    ctx.shadowColor = RED;
    ctx.shadowBlur = s * 0.08;
    ctx.lineWidth = line;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
}

/**
 * Works out how the Screen mesh's UVs lie relative to its front view (x right, y up in the
 * model; the module faces +Z), so the icon is drawn upright and unstretched whatever way the
 * UVs were unwrapped. Fits u,v as a linear function of x,y over all vertices (least squares).
 */
function fitScreenView(
  geo: { getAttribute: (n: string) => { count: number; getX: (i: number) => number; getY: (i: number) => number } | undefined },
  cw: number,
  ch: number,
): { w: number; h: number; m: DOMMatrix2DInit } | undefined {
  const pos = geo.getAttribute("position");
  const uv = geo.getAttribute("uv");
  if (!pos || !uv || pos.count < 3) return undefined;
  let xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity;
  // Normal equations for [x y 1]·k = u (and = v).
  let Sxx = 0, Sxy = 0, Sx = 0, Syy = 0, Sy = 0, n = 0;
  let Sxu = 0, Syu = 0, Su = 0, Sxv = 0, Syv = 0, Sv = 0;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), u = uv.getX(i), v = uv.getY(i);
    xmin = Math.min(xmin, x); xmax = Math.max(xmax, x); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
    Sxx += x * x; Sxy += x * y; Sx += x; Syy += y * y; Sy += y; n += 1;
    Sxu += x * u; Syu += y * u; Su += u; Sxv += x * v; Syv += y * v; Sv += v;
  }
  // Solve [[Sxx Sxy Sx][Sxy Syy Sy][Sx Sy n]]·k = b by Cramer's rule.
  const det3 = (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, k: number) =>
    a * (e * k - f * h) - b * (d * k - f * g) + c * (d * h - e * g);
  const D = det3(Sxx, Sxy, Sx, Sxy, Syy, Sy, Sx, Sy, n);
  const solve = (b0: number, b1: number, b2: number): [number, number, number] | null => {
    if (Math.abs(D) < 1e-30) return null;
    return [
      det3(b0, Sxy, Sx, b1, Syy, Sy, b2, Sy, n) / D,
      det3(Sxx, b0, Sx, Sxy, b1, Sy, Sx, b2, n) / D,
      det3(Sxx, Sxy, b0, Sxy, Syy, b1, Sx, Sy, b2) / D,
    ];
  };
  const ku = solve(Sxu, Syu, Su);
  const kv = solve(Sxv, Syv, Sv);
  const sx = xmax - xmin;
  const sy = ymax - ymin;
  if (!ku || !kv || sx <= 0 || sy <= 0) return undefined;
  // View space: X in [0, w] left→right, Y in [0, h] top→bottom; x = xmin + X/w·sx, y = ymax − Y/h·sy.
  const w = 512;
  const h = (512 * sy) / sx;
  // Canvas pixel: px = cw·u, py = ch·(1 − v) (CanvasTexture flips Y).
  const e = cw * (ku[0] * xmin + ku[1] * ymax + ku[2]);
  const f = ch * (1 - (kv[0] * xmin + kv[1] * ymax + kv[2]));
  return {
    w,
    h,
    m: {
      a: (cw * ku[0] * sx) / w,
      b: (-ch * kv[0] * sx) / w,
      c: (-cw * ku[1] * sy) / h,
      d: (ch * kv[1] * sy) / h,
      e,
      f,
    },
  };
}

export function Band3D({ className, reduce }: { className?: string; reduce: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce || ready) v.pause();
    else void v.play().catch(() => {});
  }, [reduce, ready]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    void (async () => {
      // Skip quietly when the model hasn't been added yet: the clip stays.
      const head = await fetch(MODEL_URL, { method: "HEAD" }).catch(() => null);
      const type = head?.headers.get("content-type") ?? "";
      if (!head?.ok || type.includes("text/html") || disposed) return;

      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader.js");
      const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: keep the clip
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.className = "x-band3d-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(2, 3, 4);
      scene.add(key, new THREE.AmbientLight(0xffffff, 0.25));

      const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 100);
      const pivot = new THREE.Group();
      scene.add(pivot);

      const draco = new DRACOLoader().setDecoderPath("/draco/");
      const loader = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);
      let gltf: Awaited<ReturnType<typeof loader.loadAsync>>;
      try {
        gltf = await loader.loadAsync(MODEL_URL);
      } catch {
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }
      if (disposed) {
        renderer.dispose();
        return;
      }
      const model = gltf.scene;
      // Centre the model and frame it so it fills the box at any size.
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const centre = box.getCenter(new THREE.Vector3());
      model.position.sub(centre);
      pivot.add(model);
      const radius = size.length() / 2;
      const dist = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.08;
      camera.position.set(0, 0, dist);
      camera.near = dist / 100;
      camera.far = dist * 10;
      camera.updateProjectionMatrix();

      // The screen: draw on the "Screen" mesh if the model has one; else tint the old icon.
      let screenCtx: CanvasRenderingContext2D | null = null;
      let screenView: ReturnType<typeof fitScreenView> = undefined;
      let screenTex: InstanceType<typeof THREE.CanvasTexture> | null = null;
      let iconMat: InstanceType<typeof THREE.MeshStandardMaterial> | null = null;
      model.traverse((o) => {
        const mesh = o as InstanceType<typeof THREE.Mesh>;
        if (!mesh.isMesh) return;
        const mat = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>;
        const name = `${mesh.name} ${mat?.name ?? ""}`;
        if (/screen/i.test(name) && !screenCtx) {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 768;
          screenCtx = canvas.getContext("2d");
          screenView = fitScreenView(mesh.geometry, canvas.width, canvas.height);
          screenTex = new THREE.CanvasTexture(canvas);
          screenTex.colorSpace = THREE.SRGBColorSpace;
          screenTex.anisotropy = 4;
          mesh.material = new THREE.MeshStandardMaterial({
            map: screenTex,
            emissiveMap: screenTex,
            emissive: new THREE.Color(0xffffff),
            emissiveIntensity: 1.6,
            roughness: 0.18,
            metalness: 0,
          });
        } else if (/nfc|icon/i.test(name) && mat && "emissive" in mat) {
          iconMat = mat.clone();
          mesh.material = iconMat;
        }
      });
      let link: Link = "online";
      let linkT = 1; // progress of the current link change
      const iconOrange = new THREE.Color(ORANGE);
      const iconRed = new THREE.Color(RED);

      const resize = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Spin + lean toward the mouse + drag with inertia.
      let yaw = -0.5;
      let pitch = 0.12;
      let spin = 0.35; // rad/s when idle
      let velocity = 0;
      let leanX = 0;
      let leanY = 0;
      let targetLeanX = 0;
      let targetLeanY = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let downX = 0;
      let downY = 0;
      let downAt = 0;
      // Click → spin round and settle facing the viewer (module faces +Z, camera sits on +Z).
      let focus: { from: number; to: number; pitchFrom: number; t: number; dur: number } | null = null;
      let focused = false;
      let resumeAt = 0;
      const canvas = renderer.domElement;

      const toggle = () => {
        const still = reduceRef.current;
        if (!focused) {
          const extra = still ? 0 : TAU; // one full turn for show, then land facing you
          const to = Math.ceil(yaw / TAU) * TAU + extra;
          focus = { from: yaw, to, pitchFrom: pitch, t: 0, dur: still ? 0.01 : 1.5 };
          focused = true;
          velocity = 0;
          link = "offline";
          linkT = still ? 1 : -0.9; // starts once the band has nearly landed
        } else {
          focused = false;
          link = "online";
          linkT = still ? 1 : 0;
          resumeAt = performance.now() + (still ? 0 : 1400);
        }
      };

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        targetLeanX = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 0.6;
        targetLeanY = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 0.8;
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        focus = null;
        yaw += dx * 0.01;
        pitch = THREE.MathUtils.clamp(pitch + dy * 0.006, -0.9, 0.9);
        velocity = dx * 0.6;
      };
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = downX = e.clientX;
        lastY = downY = e.clientY;
        downAt = performance.now();
        canvas.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        el.classList.remove("is-dragging");
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moved < 6 && performance.now() - downAt < 500) toggle();
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);

      // Only render while the hero is on screen.
      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
      });
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        if (!visible) return;
        const still = reduceRef.current;
        if (focus) {
          focus.t = Math.min(1, focus.t + dt / focus.dur);
          const k = 1 - Math.pow(1 - focus.t, 4); // fast spin, soft landing
          yaw = focus.from + (focus.to - focus.from) * k;
          pitch = focus.pitchFrom * (1 - k);
          if (focus.t >= 1) focus = null;
        } else if (!dragging) {
          velocity *= 0.94;
          const spinning = !still && !focused && performance.now() >= resumeAt;
          yaw += (spinning ? spin : 0) * dt + velocity * dt;
        }
        const lean = still ? 0 : focused ? 0.25 : 1;
        leanX += (targetLeanX * lean - leanX) * 0.06;
        leanY += (targetLeanY * lean - leanY) * 0.06;
        pivot.rotation.set(pitch + leanX, yaw + leanY, 0);

        if (linkT < 1) linkT = Math.min(1, linkT + dt / 1.6);
        const shown = clamp01(linkT);
        if (screenCtx && screenTex) {
          drawScreen(screenCtx, link, shown, clock.elapsedTime, screenView);
          screenTex.needsUpdate = true;
        }
        if (iconMat) {
          const k = link === "offline" ? easeInOut(shown) : 1 - easeInOut(shown);
          iconMat.emissive.copy(iconOrange).lerp(iconRed, k);
          iconMat.color.copy(iconOrange).lerp(iconRed, k);
        }
        renderer.render(scene, camera);
      };
      frame();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("pointercancel", onUp);
        screenTex?.dispose();
        draco.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
      void spin;
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <span className={cn("x-band3d", ready && "is-ready", className)} ref={host}>
      <video
        ref={video}
        className="x-band3d-clip"
        src="/media/band-spin.mp4"
        poster="/media/band-spin-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />
    </span>
  );
}
