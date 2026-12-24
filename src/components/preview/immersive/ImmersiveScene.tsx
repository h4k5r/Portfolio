"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { portfolioData } from "@/data/portfolioData";
import type { PartId } from "../ClusterDrawing";
import { buildWorld } from "./buildWorld";
import {
  CERTS_CENTER,
  EVALUATION_CENTER,
  EVALUATION_SITES,
  EXPERIENCE_CENTER,
  PART_LABELS,
  STEPS,
  STOP_IDS,
  STOPS,
  TOOLS_CENTER,
  type Stop,
  type StopId,
  type Vec3,
  type WorldLabel,
} from "./world";
import styles from "./ImmersiveScene.module.css";

const FOV = 30;
const BACKGROUND = 0x0a0b0d;
const NARROW = 860;
const FLIGHT_MS = 1100;

const LAYERS = portfolioData.architectureLayers.filter(
  (layer) => layer.id !== "workloads"
);
const [, ...EXAMS] = portfolioData.certifications;
const STEP_STOPS: StopId[][] = [
  ["experience", "experience-more"],
  ["experience-2"],
  ["experience-3"],
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Everything about the view that changes from one stop to the next. */
interface Pose {
  x: number;
  y: number;
  z: number;
  /** Logarithm of the radius, so zooming feels even. */
  zoom: number;
  azimuth: number;
  elevation: number;
  trail: number;
  open: number;
  step: number;
}

const poseAt = (id: StopId): Pose => {
  const stop: Stop = STOPS[id];
  const [x, y, z] = stop.target;
  return {
    x,
    y,
    z,
    zoom: Math.log(stop.radius),
    azimuth: stop.azimuth,
    elevation: stop.elevation,
    trail: STOP_IDS.indexOf(id) / (STOP_IDS.length - 1),
    open: id === "tools" ? 1 : 0,
    // Far from every step, so none of them is lit.
    step: stop.step ?? -9,
  };
};

const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  z: mix(a.z, b.z, t),
  zoom: mix(a.zoom, b.zoom, t),
  azimuth: mix(a.azimuth, b.azimuth, t),
  elevation: mix(a.elevation, b.elevation, t),
  trail: mix(a.trail, b.trail, t),
  open: mix(a.open, b.open, t),
  step: mix(a.step, b.step, t),
});

const LABELS: WorldLabel[] = [
  ...PART_LABELS,
  ...EVALUATION_SITES.map(({ name, offset: [x, z] }): WorldLabel => ({
    id: name,
    text: name,
    at: [EVALUATION_CENTER[0] + x - 2.2, 1.4, EVALUATION_CENTER[2] + z - 1.8],
    stops: ["evaluation"],
  })),
  ...portfolioData.experience.slice(0, STEPS.length).map((job, i): WorldLabel => ({
    id: job.id,
    text: job.period,
    at: [
      EXPERIENCE_CENTER[0] + STEPS[i].offset[0] - 3,
      STEPS[i].height + (STEPS[i].blocks > 0 ? 1 : 0.2),
      EXPERIENCE_CENTER[2] + STEPS[i].offset[1] - 3,
    ],
    stops: STEP_STOPS[i],
  })),
  ...LAYERS.map((layer): WorldLabel => ({
    id: layer.id,
    text: layer.name,
    // The height is updated every frame as the stack opens.
    at: [TOOLS_CENTER[0] + 3, 0, TOOLS_CENTER[2] + 3],
    stops: ["tools"],
    below: true,
  })),
  {
    id: "kubestronaut",
    text: "Kubestronaut",
    at: [CERTS_CENTER[0], 3.1, CERTS_CENTER[2]],
    stops: ["certifications"],
  },
  ...EXAMS.map((exam): WorldLabel => ({
    id: exam.name,
    text: exam.name.match(/\(([^)]+)\)/)?.[1] ?? exam.name,
    at: [0, 0, 0],
    stops: ["certifications"],
  })),
];

interface ImmersiveSceneProps {
  /** The panel on screen. Changing it flies the camera there. */
  stop: StopId;
  isMainDown: boolean;
  selected: PartId;
  onSelect: (part: PartId) => void;
}

/** A fixed, full-screen world behind the page. */
export const ImmersiveScene: React.FC<ImmersiveSceneProps> = ({
  stop,
  isMainDown,
  selected,
  onSelect,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef(new Map<string, HTMLElement>());
  const stateRef = useRef({ stop, isMainDown, selected, onSelect });
  const refreshRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current = { stop, isMainDown, selected, onSelect };
    refreshRef.current?.();
  }, [stop, isMainDown, selected, onSelect]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      // Without WebGL the page is still complete, just without the world.
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const world = buildWorld(LAYERS.map((layer) => layer.nodes.length));
    const fog = new THREE.Fog(BACKGROUND, 1, 100);
    world.scene.background = new THREE.Color(BACKGROUND);
    world.scene.fog = fog;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 1200);
    renderer.domElement.style.display = "block";
    stage.appendChild(renderer.domElement);

    let width = 1;
    let height = 1;
    let frame = 0;
    let lastTime = performance.now();
    let hovered: PartId | null = null;
    const look = { x: 0, y: 0, targetX: 0, targetY: 0 };

    let destination = stateRef.current.stop;
    let from = poseAt(destination);
    let to = from;
    let pose = from;
    let progress = 1;

    const isNarrow = () => width < NARROW;

    const placeCamera = () => {
      // The part of the screen that text leaves free.
      const free = isNarrow()
        ? { width: 0.94, height: 0.34, x: 0.5, y: 0.25 }
        : { width: 0.5, height: 0.78, x: 0.73, y: 0.47 };
      const halfHeight = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const reach = Math.min(
        halfHeight * free.height,
        halfHeight * camera.aspect * free.width
      );
      // Rise mid-flight, more on longer trips, so the way there is visible.
      const trip = Math.hypot(to.x - from.x, to.z - from.z);
      const lift = Math.min(trip / 60, 0.4) * Math.sin(Math.PI * smooth(progress));
      const distance = (Math.exp(pose.zoom) / reach) * 0.9 * (1 + lift);

      const azimuth = THREE.MathUtils.degToRad(pose.azimuth - look.x * 5);
      const elevation = THREE.MathUtils.degToRad(pose.elevation + look.y * 3);
      camera.position.set(
        pose.x + Math.sin(azimuth) * Math.cos(elevation) * distance,
        pose.y + Math.sin(elevation) * distance,
        pose.z + Math.cos(azimuth) * Math.cos(elevation) * distance
      );
      camera.lookAt(pose.x, pose.y, pose.z);
      camera.setViewOffset(
        width,
        height,
        (0.5 - free.x) * width,
        (0.5 - free.y) * height,
        width,
        height
      );
      // Labels are projected before the renderer would update this.
      camera.updateMatrixWorld();
      fog.near = distance * 1.1;
      fog.far = distance * 2.4;
    };

    const projected = new THREE.Vector3();
    const labelWidths = new Map<string, number>();
    const anchorOf = (label: WorldLabel): Vec3 => {
      const layer = LAYERS.findIndex((item) => item.id === label.id);
      if (layer >= 0) {
        return [label.at[0], world.layerHeight(layer), label.at[2]];
      }
      const exam = EXAMS.findIndex((item) => item.name === label.id);
      return exam >= 0 ? world.examPositions[exam] : label.at;
    };
    const placeLabels = () => {
      // Labels wait for the camera to settle.
      const opacity = Math.min(Math.max((progress - 0.75) * 4, 0), 1);
      for (const label of LABELS) {
        const element = labelRefs.current.get(label.id);
        if (!element) continue;
        const isVisible =
          opacity > 0 &&
          label.stops.includes(destination) &&
          !(label.wideOnly && isNarrow());
        element.style.visibility = isVisible ? "visible" : "hidden";
        if (!isVisible) continue;

        projected.set(...anchorOf(label)).project(camera);
        // Keep the whole label on screen, using its width since the last resize.
        const labelWidth = labelWidths.get(label.id) ?? element.offsetWidth;
        labelWidths.set(label.id, labelWidth);
        const half = labelWidth / 2 + 4;
        const x = Math.min(
          Math.max((projected.x * 0.5 + 0.5) * width, half),
          width - half
        );
        const y = (-projected.y * 0.5 + 0.5) * height;
        element.style.opacity = String(opacity);
        element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, ${label.below ? "15%" : "-115%"})`;
      }
    };

    const render = (now: number) => {
      const elapsed = Math.min(Math.max(now - lastTime, 0), 100);
      lastTime = now;
      const ease = (rate: number) =>
        reducedMotion ? 1 : 1 - Math.exp((-elapsed / 1000) * rate);

      progress = reducedMotion ? 1 : Math.min(progress + elapsed / FLIGHT_MS, 1);
      pose = mixPose(from, to, smooth(progress));
      look.x += (look.targetX - look.x) * ease(4);
      look.y += (look.targetY - look.y) * ease(4);

      world.animate(reducedMotion ? 0.4 : now / 1000, ease(6), pose);
      placeCamera();
      placeLabels();
      renderer.render(world.scene, camera);
    };

    const loop = (now: number) => {
      render(now);
      frame = requestAnimationFrame(loop);
    };

    const refresh = () => {
      const next = stateRef.current.stop;
      if (next !== destination) {
        // Leave from wherever the camera is, even in the middle of a flight.
        destination = next;
        from = pose;
        to = poseAt(next);
        progress = 0;
      }
      world.setState({ ...stateRef.current, hovered });
      if (reducedMotion) {
        // There is no loop with reduced motion, only a redraw when needed.
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(render);
      }
    };
    refreshRef.current = refresh;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pick = (event: MouseEvent): PartId | null => {
      if (destination !== "home" && destination !== "work") return null;
      pointer.set(
        (event.clientX / width) * 2 - 1,
        -(event.clientY / height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
      const [hit] = raycaster.intersectObjects(world.pickable, false);
      return (hit?.object.userData.part as PartId | undefined) ?? null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !reducedMotion) {
        look.targetX = (event.clientX / width) * 2 - 1;
        look.targetY = (event.clientY / height) * 2 - 1;
      }
      const next = event.target === renderer.domElement ? pick(event) : null;
      if (next === hovered) return;
      hovered = next;
      renderer.domElement.style.cursor = next ? "pointer" : "";
      refresh();
    };
    const handleClick = (event: MouseEvent) => {
      const part = pick(event);
      if (part) stateRef.current.onSelect(part);
    };

    const resizeObserver = new ResizeObserver(() => {
      width = Math.max(stage.clientWidth, 1);
      height = Math.max(stage.clientHeight, 1);
      camera.aspect = width / height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      labelWidths.clear();
      // Resizing clears the canvas, so draw again straight away.
      render(performance.now());
    });

    refresh();
    resizeObserver.observe(stage);
    window.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("click", handleClick);
    if (!reducedMotion) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      refreshRef.current = null;
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("click", handleClick);
      world.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const setLabelRef = (id: string) => (element: HTMLElement | null) => {
    if (element) labelRefs.current.set(id, element);
    else labelRefs.current.delete(id);
  };

  return (
    <div ref={stageRef} className={styles.stage}>
      <div className={styles.labels}>
        {LABELS.map(({ id, text, part }) =>
          part ? (
            <button
              key={id}
              ref={setLabelRef(id)}
              type="button"
              className={styles.part}
              data-down={isMainDown && part === "prod-main"}
              aria-pressed={selected === part}
              onClick={() => onSelect(part)}
            >
              {text}
            </button>
          ) : (
            <span key={id} ref={setLabelRef(id)} className={styles.label} aria-hidden="true">
              {text}
            </span>
          )
        )}
      </div>
    </div>
  );
};
