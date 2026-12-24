import * as THREE from "three";
import type { PartId } from "../ClusterDrawing";
import {
  BACKUP,
  FROM_INFRA,
  INFRA_NODES,
  INFRA_PLATE,
  MAIN_NODES,
  MAIN_PLATE,
  mirrorBox,
  mirrorPoint,
  PROXY,
  type BoxSpec,
  type Point,
} from "../platformPlan";
import {
  CERTS_CENTER,
  EVALUATION_CENTER,
  EVALUATION_SITES,
  EXPERIENCE_CENTER,
  STEPS,
  TOOLS_CENTER,
  TRAIL,
} from "./world";

const COBALT = 0x4c8dff;
const GREEN = 0x34b27b;
const GREY = 0x8e95a0;
const FAULT = 0xed1844;
const HAIRLINE = 0x343a44;

const FACE_TOP = new THREE.Color(0x262b33);
const FACE_LEFT = new THREE.Color(0x1c2026);
const FACE_RIGHT = new THREE.Color(0x16191d);
const PLATE = new THREE.Color(0x101215);

/** Face and edge materials for one object, so it can be tinted as a whole. */
class Skin {
  readonly edge: THREE.LineBasicMaterial;
  readonly top = this.face(FACE_TOP);
  readonly left = this.face(FACE_LEFT);
  readonly right = this.face(FACE_RIGHT);
  /** Box faces in three.js order: +x, -x, +y, -y, +z, -z. */
  readonly faces = [
    this.right,
    this.right,
    this.top,
    this.top,
    this.left,
    this.left,
  ];

  constructor(readonly color: number) {
    this.edge = new THREE.LineBasicMaterial({ color });
  }

  private face(color: THREE.Color) {
    // Pushed back slightly so edges draw cleanly on top of faces.
    return new THREE.MeshBasicMaterial({
      color,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
  }

  paint(tint: number, isDown = false) {
    const env = new THREE.Color(this.color);
    this.top.color.copy(FACE_TOP).lerp(env, tint);
    this.left.color.copy(FACE_LEFT).lerp(env, tint * 0.6);
    this.right.color.copy(FACE_RIGHT).lerp(env, tint * 0.3);
    this.edge.color.set(isDown ? FAULT : this.color);
  }

  dispose() {
    for (const material of [this.edge, this.top, this.left, this.right]) {
      material.dispose();
    }
  }
}

interface Part {
  skin: Skin;
  /** Everything that collapses when the cluster goes down. */
  nodes: THREE.Group;
}

interface Pulse {
  mesh: THREE.Mesh;
  points: THREE.Vector3[];
  offset: number;
  speed: number;
}

const toVector = ([x, z]: Point | [number, number], y = 0.03) =>
  new THREE.Vector3(x, y, z);

const pathLength = (points: THREE.Vector3[]) =>
  points.slice(1).reduce((sum, p, i) => sum + p.distanceTo(points[i]), 0);

/** Position at `t` (0 to 1) along a run of straight segments. */
const pointOnPath = (
  points: THREE.Vector3[],
  t: number,
  target: THREE.Vector3
) => {
  let remaining = pathLength(points) * t;
  for (let i = 1; i < points.length; i++) {
    const length = points[i].distanceTo(points[i - 1]);
    if (remaining <= length || i === points.length - 1) {
      return target.lerpVectors(
        points[i - 1],
        points[i],
        Math.min(remaining / length, 1)
      );
    }
    remaining -= length;
  }
  return target.copy(points[0]);
};

export const buildWorld = (toolCounts: number[]) => {
  const scene = new THREE.Scene();
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0.5);
  const unitEdges = new THREE.EdgesGeometry(unitBox);
  const geometries: THREE.BufferGeometry[] = [unitBox, unitEdges];
  const lineMaterials: THREE.Material[] = [];
  const skins: Skin[] = [];
  const pickable: THREE.Mesh[] = [];

  const makeSkin = (color: number) => {
    const skin = new Skin(color);
    skins.push(skin);
    return skin;
  };

  const plateFace = new THREE.MeshBasicMaterial({
    color: PLATE,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
  });
  lineMaterials.push(plateFace);

  const addBox = (
    parent: THREE.Object3D,
    box: BoxSpec,
    skin: Skin,
    { y = 0, part, isPlate = false }: { y?: number; part?: PartId; isPlate?: boolean } = {}
  ) => {
    const mesh = new THREE.Mesh(unitBox, isPlate ? plateFace : skin.faces);
    const edges = new THREE.LineSegments(unitEdges, skin.edge);
    for (const object of [mesh, edges]) {
      object.position.set(box.x, y, box.y);
      object.scale.set(box.w, Math.max(box.h, 0.02), box.d);
      parent.add(object);
    }
    if (part) {
      mesh.userData.part = part;
      pickable.push(mesh);
    }
  };

  const addLine = (
    points: THREE.Vector3[],
    color: number,
    { dashed = false, opacity = 1 } = {}
  ) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const options = { color, transparent: opacity < 1, opacity };
    const material = dashed
      ? new THREE.LineDashedMaterial({ ...options, dashSize: 0.25, gapSize: 0.2 })
      : new THREE.LineBasicMaterial(options);
    const line = new THREE.Line(geometry, material);
    if (dashed) line.computeLineDistances();
    geometries.push(geometry);
    lineMaterials.push(material);
    scene.add(line);
    return { line, material };
  };

  const pulses: Pulse[] = [];
  const addPulses = (
    points: THREE.Vector3[],
    color: number,
    count: number,
    speed: number
  ) => {
    const material = new THREE.MeshBasicMaterial({ color });
    lineMaterials.push(material);
    return Array.from({ length: count }, (_, i) => {
      const mesh = new THREE.Mesh(unitBox, material);
      mesh.scale.set(0.16, 0.06, 0.16);
      scene.add(mesh);
      const pulse = { mesh, points, offset: i / count, speed };
      pulses.push(pulse);
      return pulse;
    });
  };

  // Platform: the five clusters and their proxies.
  const parts = new Map<PartId, Part>();
  const addPart = (
    id: PartId,
    color: number,
    boxes: BoxSpec[],
    plate?: BoxSpec
  ) => {
    const skin = makeSkin(color);
    const nodes = new THREE.Group();
    if (plate) addBox(scene, plate, skin, { y: -0.02, part: id, isPlate: true });
    for (const box of boxes) addBox(nodes, box, skin, { part: id });
    scene.add(nodes);
    parts.set(id, { skin, nodes });
  };

  addPart("infra", COBALT, INFRA_NODES, INFRA_PLATE);
  addPart("prod-main", GREEN, MAIN_NODES, MAIN_PLATE);
  addPart("prod-backup", GREEN, [BACKUP]);
  addPart("prod-proxy", GREEN, [PROXY]);
  addPart("dev-main", GREY, MAIN_NODES.map(mirrorBox), mirrorBox(MAIN_PLATE));
  addPart("dev-backup", GREY, [mirrorBox(BACKUP)]);
  addPart("dev-proxy", GREY, [mirrorBox(PROXY)]);

  const toMain: Point[] = [[9, 14.8], [4.8, 14.8], [4.8, 11.4]];
  const toBackup: Point[] = [[9, 14.8], [3.4, 14.8]];
  const mainPath = toMain.map((p) => toVector(p));
  const backupPath = toBackup.map((p) => toVector(p));
  // Traffic always reaches the proxy, so only the branch to main can fail.
  addLine(mainPath.slice(0, 2), GREEN);
  const mainRoute = addLine(mainPath.slice(1), GREEN);
  addLine(backupPath.map((p, i) => (i === 0 ? mainPath[1] : p)), GREEN, { dashed: true, opacity: 0.6 });
  addLine(toMain.map((p) => toVector(mirrorPoint(p))), GREY, { opacity: 0.7 });
  addLine(toBackup.map((p) => toVector(mirrorPoint(p))), GREY, {
    dashed: true,
    opacity: 0.5,
  });
  const prodTraffic = addPulses(mainPath, GREEN, 4, 0.32);

  for (const points of [FROM_INFRA, FROM_INFRA.map(mirrorPoint)]) {
    const infraPath = points.map((p) => toVector(p));
    addLine(infraPath, COBALT);
    addPulses(infraPath, COBALT, 1, 0.4);
  }

  // Evaluation: three clusters in a mesh.
  const evaluationSkin = makeSkin(COBALT);
  const [vx, , vz] = EVALUATION_CENTER;
  const siteCenters = EVALUATION_SITES.map(({ offset: [ox, oz] }) => {
    const move = (box: BoxSpec): BoxSpec => ({
      ...box,
      x: box.x + vx + ox - MAIN_PLATE.w / 2,
      y: box.y + vz + oz - MAIN_PLATE.y - MAIN_PLATE.d / 2,
    });
    addBox(scene, move(MAIN_PLATE), evaluationSkin, { y: -0.02, isPlate: true });
    for (const node of MAIN_NODES) addBox(scene, move(node), evaluationSkin);
    return new THREE.Vector3(vx + ox, -0.01, vz + oz);
  });
  siteCenters.forEach((from, i) => {
    const to = siteCenters[(i + 1) % siteCenters.length];
    addLine([from, to], COBALT, { opacity: 0.8 });
    addPulses([from, to], COBALT, 1, 0.16);
  });

  // Experience: one step per job.
  const stepSkins = STEPS.map(({ offset: [ox, oz], height, blocks }) => {
    const skin = makeSkin(COBALT);
    const x = EXPERIENCE_CENTER[0] + ox - 3;
    const z = EXPERIENCE_CENTER[2] + oz - 3;
    addBox(scene, { x, y: z, w: 6, d: 6, h: height }, skin);
    for (let i = 0; i < blocks; i++) {
      const isLone = blocks === 1;
      addBox(
        scene,
        {
          x: x + (isLone ? 2.4 : 0.5 + i * 1.05),
          y: z + 2.4,
          w: isLone ? 1.2 : 0.8,
          d: isLone ? 1.2 : 0.8,
          h: isLone ? 0.8 : 1,
        },
        skin,
        { y: height }
      );
    }
    return skin;
  });

  // Tools: one plate per layer of the stack, one block per tool.
  const layers = toolCounts.map((count) => {
    const layer = new THREE.Group();
    const skin = makeSkin(COBALT);
    addBox(layer, { x: -3, y: -3, w: 6, d: 6, h: 0.22 }, skin);
    for (let i = 0; i < count; i++) {
      addBox(
        layer,
        {
          x: -2.6 + (i % 4) * 1.4,
          y: -2.5 + Math.floor(i / 4) * 1.9,
          w: 1,
          d: 1,
          h: 0.36,
        },
        skin,
        { y: 0.22 }
      );
    }
    layer.position.set(TOOLS_CENTER[0], 0, TOOLS_CENTER[2]);
    scene.add(layer);
    return layer;
  });

  // Certifications: five exams around the title they add up to.
  const examSkin = makeSkin(COBALT);
  const titleSkin = makeSkin(COBALT);
  titleSkin.paint(0.5);
  const [cx, , cz] = CERTS_CENTER;
  addBox(scene, { x: cx - 1, y: cz - 1, w: 2, d: 2, h: 3 }, titleSkin);
  const examPositions = Array.from({ length: 5 }, (_, i) => {
    // Turned so the tall block doesn't hide any exam from the camera.
    const angle = (i / 5) * Math.PI * 2 + THREE.MathUtils.degToRad(20);
    const x = cx + Math.cos(angle) * 4.4;
    const z = cz + Math.sin(angle) * 4.4;
    addBox(scene, { x: x - 0.7, y: z - 0.7, w: 1.4, d: 1.4, h: 1 }, examSkin);
    addLine([toVector([x, z]), toVector([cx, cz])], COBALT, { opacity: 0.8 });
    return [x, 1, z] as [number, number, number];
  });

  // Trail between the places, with a marker for how far the reader has got.
  const trail = TRAIL.map((p) => toVector(p, -0.04));
  addLine(trail, HAIRLINE);
  const markerMaterial = new THREE.MeshBasicMaterial({ color: COBALT });
  lineMaterials.push(markerMaterial);
  const marker = new THREE.Mesh(unitBox, markerMaterial);
  marker.scale.set(0.5, 0.08, 0.5);
  scene.add(marker);

  let isMainDown = false;

  return {
    scene,
    pickable,
    examPositions,

    setState(next: {
      isMainDown: boolean;
      selected: PartId;
      hovered: PartId | null;
    }) {
      isMainDown = next.isMainDown;
      for (const [id, { skin }] of parts) {
        const tint = id === next.selected ? 0.45 : id === next.hovered ? 0.2 : 0;
        const isDown = isMainDown && id === "prod-main";
        skin.paint(isDown ? 0 : tint, isDown);
      }
      mainRoute.material.color.set(isMainDown ? FAULT : GREEN);
      for (const pulse of prodTraffic) {
        pulse.points = isMainDown ? backupPath : mainPath;
      }
    },

    /** Moves everything that moves. `ease` is 1 when motion is reduced. */
    animate(time: number, ease: number, view: { trail: number; open: number; step: number }) {
      const main = parts.get("prod-main");
      if (main) {
        const height = isMainDown ? 0.06 : 1;
        main.nodes.scale.y += (height - main.nodes.scale.y) * ease;
      }
      for (const { mesh, points, offset, speed } of pulses) {
        pointOnPath(points, (time * speed + offset) % 1, mesh.position);
        mesh.position.x -= 0.08;
        mesh.position.z -= 0.08;
      }
      layers.forEach((layer, i) => {
        layer.position.y = i * (0.6 + view.open * 2.8);
      });
      stepSkins.forEach((skin, i) => {
        skin.paint(Math.max(0, 1 - Math.abs(view.step - i)) * 0.12);
      });
      // The trip hasn't started at the top of the page.
      marker.visible = view.trail > 0.02;
      pointOnPath(trail, view.trail, marker.position);
      marker.position.x -= 0.25;
      marker.position.z -= 0.25;
    },

    /** Current height of a tool layer, for its label. */
    layerHeight: (index: number) => layers[index].position.y,

    dispose() {
      for (const geometry of geometries) geometry.dispose();
      for (const material of lineMaterials) material.dispose();
      for (const skin of skins) skin.dispose();
    },
  };
};
