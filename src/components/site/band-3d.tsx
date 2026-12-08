import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The staff wristband as a live 3D model (public/models/riwaq-band.glb, built in Blender).
 * It spins slowly, leans toward the mouse, and can be dragged round. Until the model has loaded,
 * or if WebGL or the file is missing, the studio clip (band-spin.mp4) shows instead.
 * Under prefers-reduced-motion it does not spin or lean on its own; dragging still works.
 */
const MODEL_URL = "/models/riwaq-band.glb";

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
      const dist = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 0.92;
      camera.position.set(0, 0, dist);
      camera.near = dist / 100;
      camera.far = dist * 10;
      camera.updateProjectionMatrix();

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
      const canvas = renderer.domElement;

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        targetLeanX = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 0.6;
        targetLeanY = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 0.8;
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        yaw += dx * 0.01;
        pitch = THREE.MathUtils.clamp(pitch + dy * 0.006, -0.9, 0.9);
        velocity = dx * 0.6;
      };
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        el.classList.remove("is-dragging");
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
        if (!dragging) {
          velocity *= 0.94;
          yaw += (still ? 0 : spin) * dt + velocity * dt;
        }
        const lean = still ? 0 : 1;
        leanX += (targetLeanX * lean - leanX) * 0.06;
        leanY += (targetLeanY * lean - leanY) * 0.06;
        pivot.rotation.set(pitch + leanX, yaw + leanY, 0);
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
