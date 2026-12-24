import type { PartId } from "../ClusterDrawing";

/** World units match the floor plan: x runs right-down, z left-down, y up. */
export type Vec3 = [number, number, number];

/** Where the camera rests for one panel of the page. */
export interface Stop {
  target: Vec3;
  /** How much of the world has to fit in the free part of the screen. */
  radius: number;
  /** Degrees around the vertical axis. 45 is the classic isometric corner. */
  azimuth: number;
  /** Degrees above the ground. */
  elevation: number;
  /** Which step of the experience stairs is lit. */
  step?: number;
}

export const EVALUATION_CENTER: Vec3 = [38, 0, -22];
export const EXPERIENCE_CENTER: Vec3 = [70, 0, -8];
export const TOOLS_CENTER: Vec3 = [94, 0, -36];
export const CERTS_CENTER: Vec3 = [124, 0, -22];

/** Newest job first, like the page. Each step stands one level higher. */
export const STEPS = [
  { offset: [0, -8] as const, height: 4.2, blocks: 5 },
  { offset: [0, 0] as const, height: 2.6, blocks: 1 },
  { offset: [0, 8] as const, height: 1, blocks: 0 },
];

const [ex, , ez] = EXPERIENCE_CENTER;
const step = (index: number): Vec3 => [
  ex + STEPS[index].offset[0],
  STEPS[index].height * 0.7,
  ez + STEPS[index].offset[1],
];

/** One stop per panel, in page order. The keys are the panels' ids. */
export const STOPS = {
  home: { target: [6, 0.4, 6.2], radius: 13.4, azimuth: 45, elevation: 34 },
  work: { target: [3.4, 0.6, 9.6], radius: 7.4, azimuth: 24, elevation: 24 },
  evaluation: { target: EVALUATION_CENTER, radius: 10.4, azimuth: 45, elevation: 38 },
  "other-work": { target: [6, 0, 6.2], radius: 13, azimuth: 80, elevation: 58 },
  experience: { target: step(0), radius: 6.4, azimuth: 62, elevation: 24, step: 0 },
  "experience-more": { target: step(0), radius: 6.8, azimuth: 26, elevation: 34, step: 0 },
  "experience-2": { target: step(1), radius: 6.4, azimuth: 52, elevation: 28, step: 1 },
  "experience-3": { target: step(2), radius: 6.4, azimuth: 40, elevation: 32, step: 2 },
  tools: { target: [TOOLS_CENTER[0], 5, TOOLS_CENTER[2]], radius: 8.6, azimuth: 45, elevation: 15 },
  certifications: { target: [CERTS_CENTER[0], 1, CERTS_CENTER[2]], radius: 6.6, azimuth: 70, elevation: 36 },
  contact: { target: [64, 0, -10], radius: 78, azimuth: 28, elevation: 42 },
} satisfies Record<string, Stop>;

export type StopId = keyof typeof STOPS;
export const STOP_IDS = Object.keys(STOPS) as StopId[];

/** The path the marker follows from the first panel to the last. */
export const TRAIL: Array<[number, number]> = [
  [17, 3],
  [38, 3],
  [38, -22],
  [70, -22],
  [70, -36],
  [94, -36],
  [124, -36],
  [124, -22],
];

export interface WorldLabel {
  id: string;
  text: string;
  at: Vec3;
  /** Panels on which the label is visible. */
  stops: StopId[];
  below?: boolean;
  /** Turns the label into a button for this cluster. */
  part?: PartId;
  /** Hidden on narrow screens, where labels would collide. */
  wideOnly?: boolean;
}

const PARTS: Array<{
  part: PartId;
  at: Vec3;
  below?: boolean;
  wideOnly?: boolean;
  /** The close-up on production leaves these outside the frame. */
  homeOnly?: boolean;
}> = [
  { part: "infra", at: [0.4, 1.3, 0.6] },
  { part: "prod-main", at: [0.4, 1.3, 7.4] },
  { part: "prod-backup", at: [0.6, 0, 16.4], below: true },
  { part: "prod-proxy", at: [5.8, 0, 16.6], below: true, wideOnly: true },
  { part: "dev-main", at: [7.4, 1.3, 0.4] },
  { part: "dev-backup", at: [16.4, 0, 0.6], below: true, homeOnly: true },
  { part: "dev-proxy", at: [16.6, 0, 5.8], below: true, wideOnly: true, homeOnly: true },
];

export const PART_LABELS: WorldLabel[] = PARTS.map(({ homeOnly, ...label }) => ({
  ...label,
  id: label.part,
  text: label.part,
  stops: homeOnly ? ["home"] : ["home", "work"],
}));

export const EVALUATION_SITES = [
  { name: "OpenStack", offset: [-7, 1] as const },
  { name: "Proxmox", offset: [1, -7] as const },
  { name: "Hyper-V", offset: [3, 3] as const },
];
