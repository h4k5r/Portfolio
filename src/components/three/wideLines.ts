import * as THREE from "three";
import {
  LineMaterial,
  type LineMaterialParameters,
} from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";

/**
 * Line thickness in CSS pixels, the same on every screen. Browsers draw
 * three.js's basic lines one device pixel wide whatever their `linewidth`,
 * which is too thin on high-density screens.
 */
const LINE_WIDTH = 1.5;
/** Small views of a detailed scene need finer lines, or they fill in. */
const SMALL_VIEW_LINE_WIDTH = 1;
const SMALL_VIEW = 640;

/** Passing `dashSize` and `gapSize` makes the line dashed. */
export const wideLineMaterial = (parameters: LineMaterialParameters) =>
  new LineMaterial({
    linewidth: LINE_WIDTH,
    dashed: parameters.dashSize !== undefined,
    ...parameters,
  });

/** Sets the thickness of every wide line to suit the width of its view. */
export const fitLineWidth = (materials: THREE.Material[], viewWidth: number) => {
  for (const material of materials) {
    if (material instanceof LineMaterial) {
      material.linewidth =
        viewWidth < SMALL_VIEW ? SMALL_VIEW_LINE_WIDTH : LINE_WIDTH;
    }
  }
};

/** A flat rectangle on the ground. A thin box would give two lines per side. */
export const flatOutline = (width: number, depth: number) => {
  const x = width / 2;
  const z = depth / 2;
  return new LineSegmentsGeometry().setPositions([
    -x, 0, -z, x, 0, -z,
    x, 0, -z, x, 0, z,
    x, 0, z, -x, 0, z,
    -x, 0, z, -x, 0, -z,
  ]);
};

/** The outline of a shape, for use with `LineSegments2`. */
export const edgeGeometry = (shape: THREE.BufferGeometry) => {
  const edges = new THREE.EdgesGeometry(shape);
  const geometry = new LineSegmentsGeometry().fromEdgesGeometry(edges);
  edges.dispose();
  return geometry;
};

/**
 * A solid surface drawn slightly further back than it is, so it doesn't cover
 * the inner half of its own outline.
 */
export const surfaceMaterial = (
  parameters: THREE.MeshStandardMaterialParameters
) =>
  new THREE.MeshStandardMaterial({
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 1,
    ...parameters,
  });
