"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcwIcon } from "lucide-react";
import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  Material,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { cn } from "@/lib/utils";

// Group nodes in robot.glb, with the colour each one has in the model.
const GROUPS: { id: string; label: string; swatch: string }[] = [
  { id: "body", label: "Body panels", swatch: "#121214" },
  { id: "wing", label: "Rear wing", swatch: "#f2bf1a" },
  { id: "laser", label: "Laser-cut decks", swatch: "#cca673" },
  { id: "printed", label: "3D-printed parts", swatch: "#f2bf1a" },
  { id: "wheels", label: "Wheels and tire", swatch: "#1f1f21" },
  { id: "electronics", label: "Electronics and bought parts", swatch: "#268040" },
  { id: "decals", label: "Decals", swatch: "#f2f2f2" },
];

const chip =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

type Api = { reset: () => void; focus: (id: string | null) => void };

export function RobotViewer() {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let raf = 0;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setState("failed"));
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    const canvas = renderer.domElement;
    canvas.className = "block size-full touch-none outline-none";
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-hidden", "true");
    el.appendChild(canvas);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.9;
    const camera = new PerspectiveCamera(38, 1, 0.01, 20);
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.listenToKeyEvents(canvas);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.autoRotate = !reduce;
    controls.autoRotateSpeed = 1.2;
    controls.addEventListener("start", () => {
      controls.autoRotate = false;
    });

    const homePos = new Vector3();
    const homeTarget = new Vector3();
    const originals = new Map<Mesh, Material>();
    const groupMeshes: Record<string, Mesh[]> = {};

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      "/play/robot/robot.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const c: Record<string, number> = {};
        model.traverse((o: Object3D) => {
          const g = GROUPS.find((x) => x.id === o.name);
          if (!g) return;
          const list: Mesh[] = [];
          o.traverse((m) => {
            if ((m as Mesh).isMesh) {
              const mesh = m as Mesh;
              const mat = (mesh.material as MeshStandardMaterial).clone();
              mesh.material = mat;
              originals.set(mesh, mat);
              list.push(mesh);
            }
          });
          groupMeshes[g.id] = list;
          c[g.id] = list.length;
        });
        scene.add(model);
        const box = new Box3().setFromObject(model);
        const center = box.getCenter(new Vector3());
        const size = box.getSize(new Vector3());
        const radius = size.length() / 2;
        const dist = radius / Math.sin((camera.fov * Math.PI) / 360) * 1.3;
        homeTarget.copy(center);
        homePos.copy(center).add(new Vector3(0.62, 0.42, 0.66).normalize().multiplyScalar(dist));
        camera.position.copy(homePos);
        controls.target.copy(homeTarget);
        controls.minDistance = dist * 0.35;
        controls.maxDistance = dist * 1.8;
        controls.update();
        setCounts(c);
        setState("ready");
      },
      undefined,
      () => !disposed && setState("failed"),
    );

    const highlightColor = new Color("#ffffff");
    api.current = {
      reset: () => {
        camera.position.copy(homePos);
        controls.target.copy(homeTarget);
        controls.update();
      },
      focus: (id) => {
        for (const [gid, list] of Object.entries(groupMeshes)) {
          for (const mesh of list) {
            const mat = mesh.material as MeshStandardMaterial;
            const dim = id !== null && gid !== id;
            mat.transparent = dim;
            mat.opacity = dim ? 0.12 : 1;
            mat.depthWrite = !dim;
            mat.emissive = id !== null && gid === id ? highlightColor : new Color(0x000000);
            mat.emissiveIntensity = id !== null && gid === id ? 0.18 : 0;
            mat.needsUpdate = true;
          }
        }
      },
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      controls.update();
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      for (const m of originals.values()) m.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
      api.current = null;
    };
  }, []);

  const pick = useCallback((id: string) => {
    setActive((cur) => {
      const next = cur === id ? null : id;
      api.current?.focus(next);
      return next;
    });
  }, []);

  const showAll = () => {
    setActive(null);
    api.current?.focus(null);
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 pb-10 sm:p-6">
      <div
        role="group"
        aria-label="Interactive 3D model of the SoutheastCon 2027 robot. Drag to rotate. Pinch or scroll to zoom. The parts list below has the same information as text."
        className="relative h-[52dvh] min-h-72 w-full overflow-hidden rounded-xl border bg-gradient-to-b from-muted/30 to-muted sm:h-[26rem]"
      >
        <div ref={host} className="absolute inset-0" />
        {state === "loading" ? (
          <p
            role="status"
            className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted-foreground"
          >
            Loading the 3D model.
          </p>
        ) : null}
        {state === "failed" ? (
          <p role="alert" className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm">
            The 3D model could not start on this device. The parts list below still works.
          </p>
        ) : null}
        {state === "ready" ? (
          <button
            type="button"
            onClick={() => api.current?.reset()}
            className="absolute right-2 top-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border bg-background/90 px-3 text-sm font-medium backdrop-blur transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-brand"
          >
            <RotateCcwIcon className="size-4" aria-hidden />
            Reset view
          </button>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {state === "ready" ? "Drag to rotate. Pinch to zoom." : " "}
      </p>

      <p className="rounded-xl border border-brand/40 bg-brand/5 px-3 py-2 text-sm font-medium">
        Design as of Sep 27, 2026. It may change before the competition on April 17, 2027.
      </p>

      <p className="text-sm text-muted-foreground">
        The robot as designed for SoutheastCon 2027: a plywood chassis with a printed race-car body and rear wing.
        It fits in a 292 × 260 × 204 mm box and weighs about 1.49 kg. The model shows the start pose, with the flag
        down and a tire pre-loaded in the left pocket.
      </p>

      <section aria-labelledby="robot-parts-h">
        <h3 id="robot-parts-h" className="mb-2 text-sm font-semibold">
          Parts by group. Tap one to highlight it.
        </h3>
        <ul className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                aria-pressed={active === g.id}
                onClick={() => pick(g.id)}
                disabled={state !== "ready" || !counts[g.id]}
                className={cn(
                  chip,
                  "disabled:cursor-default disabled:opacity-60",
                  active === g.id ? "border-brand bg-brand text-brand-foreground" : "bg-card hover:bg-muted",
                )}
              >
                <span
                  aria-hidden
                  className="size-3.5 shrink-0 rounded-full border border-foreground/30"
                  style={{ backgroundColor: g.swatch }}
                />
                {g.label}
                {counts[g.id] ? <span className="font-normal opacity-80">{counts[g.id]}</span> : null}
              </button>
            </li>
          ))}
          {active ? (
            <li>
              <button
                type="button"
                onClick={showAll}
                className={cn(chip, "border-brand text-brand hover:bg-brand/10")}
              >
                Show all
              </button>
            </li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}
