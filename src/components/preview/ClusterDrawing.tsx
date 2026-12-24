import React from "react";
import styles from "./ClusterDrawing.module.css";
import {
  BACKUP,
  ENTRY,
  FROM_INFRA,
  INFRA_NODES,
  INFRA_PLATE,
  MAIN_NODES,
  MAIN_PLATE,
  mirrorBox,
  mirrorPoint,
  PROXY,
  TO_BACKUP,
  TO_MAIN,
  type BoxSpec,
  type Point,
} from "./platformPlan";

type Env = "infra" | "prod" | "dev";

const UNIT = 40;

/** Isometric projection from floor-plan units to drawing units. */
const project = ([x, y, z = 0]: Point): string =>
  `${((x - y) * 0.866 * UNIT).toFixed(1)},${((x + y) * 0.5 * UNIT - z * UNIT).toFixed(1)}`;

const path = (points: Point[]) => points.map(project).join(" ");

const Box: React.FC<BoxSpec> = ({ x, y, w, d, h }) => (
  <g>
    <polygon
      className={styles.faceLeft}
      points={path([
        [x, y + d],
        [x + w, y + d],
        [x + w, y + d, h],
        [x, y + d, h],
      ])}
    />
    <polygon
      className={styles.faceRight}
      points={path([
        [x + w, y],
        [x + w, y + d],
        [x + w, y + d, h],
        [x + w, y, h],
      ])}
    />
    <polygon
      className={styles.faceTop}
      points={path([
        [x, y, h],
        [x + w, y, h],
        [x + w, y + d, h],
        [x, y + d, h],
      ])}
    />
  </g>
);

const Plate: React.FC<Omit<BoxSpec, "h">> = ({ x, y, w, d }) => (
  <polygon
    className={styles.plate}
    points={path([
      [x, y],
      [x + w, y],
      [x + w, y + d],
      [x, y + d],
    ])}
  />
);

export type Traffic = "main" | "backup" | "none";

export type PartId =
  | "infra"
  | "prod-main"
  | "prod-backup"
  | "prod-proxy"
  | "dev-main"
  | "dev-backup"
  | "dev-proxy";

interface ClusterDrawingProps {
  /** Pass onSelect to make every part of the drawing a button. */
  selected?: PartId;
  onSelect?: (id: PartId) => void;
  /** Production clusters that are currently offline. */
  down?: ReadonlyArray<"prod-main" | "prod-backup">;
  /** Where the production proxy is sending requests. */
  traffic?: Traffic;
  viewBox?: string;
  className?: string;
  /** Marks labels that a page may hide when it adds its own notes. */
  notedLabelClassName?: string;
  title: string;
  children?: React.ReactNode;
}

export const ClusterDrawing: React.FC<ClusterDrawingProps> = ({
  down = [],
  traffic = "main",
  viewBox = "-640 -70 1280 570",
  className,
  notedLabelClassName = "",
  title,
  children,
  selected,
  onSelect,
}) => {
  const part = (env: Env, id: PartId): React.SVGProps<SVGGElement> => {
    const isDown = down.some((downId) => downId === id);
    const className = `${styles[env]} ${isDown ? styles.down : ""}`;
    if (!onSelect) return { className };
    return {
      className: `${className} ${styles.selectable}`,
      role: "button",
      tabIndex: 0,
      "aria-label": id,
      "aria-pressed": selected === id,
      onClick: () => onSelect(id),
      onKeyDown: (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onSelect(id);
      },
    };
  };

  const route = (points: Point[], state: "live" | "standby" | "broken") => (
    <polyline className={styles[state]} points={path(points)} />
  );

  return (
    <svg
      className={`${styles.drawing} ${className ?? ""}`}
      viewBox={viewBox}
      preserveAspectRatio="xMinYMid slice"
      role={onSelect ? "group" : "img"}
      aria-label={title}
    >
      <g className={styles.infra}>
        {route(FROM_INFRA, "standby")}
        {route(FROM_INFRA.map(mirrorPoint), "standby")}
      </g>
      <g {...part("infra", "infra")}>
        <Plate {...INFRA_PLATE} />
        {INFRA_NODES.map((node) => (
          <Box key={`${node.x}-${node.y}`} {...node} />
        ))}
        <text className={`${styles.label} ${notedLabelClassName}`} x={-125} y={30} textAnchor="end">
          infra
        </text>
      </g>

      <g {...part("prod", "prod-main")}>
        <Plate {...MAIN_PLATE} />
        {MAIN_NODES.map((node) => (
          <Box key={`${node.x}-${node.y}`} {...node} />
        ))}
        <text className={`${styles.label} ${notedLabelClassName}`} x={-340} y={165} textAnchor="end">
          prod-main
        </text>
      </g>

      <g className={styles.prod}>
        {route(ENTRY, traffic === "none" ? "broken" : "live")}
        {route(
          TO_MAIN,
          down.includes("prod-main")
            ? "broken"
            : traffic === "main"
              ? "live"
              : "standby"
        )}
        {route(
          TO_BACKUP,
          down.includes("prod-backup")
            ? "broken"
            : traffic === "backup"
              ? "live"
              : "standby"
        )}
      </g>

      <g {...part("prod", "prod-backup")}>
        <Box {...BACKUP} />
        <text className={`${styles.label} ${notedLabelClassName}`} x={-625} y={428}>
          prod-backup
        </text>
      </g>
      <g {...part("prod", "prod-proxy")}>
        <Box {...PROXY} />
        <text className={`${styles.label} ${notedLabelClassName}`} x={-410} y={480}>
          prod-proxy
        </text>
      </g>

      <g {...part("dev", "dev-main")}>
        <Plate {...mirrorBox(MAIN_PLATE)} />
        {MAIN_NODES.map((node) => (
          <Box key={`${node.x}-${node.y}`} {...mirrorBox(node)} />
        ))}
        <text className={styles.label} x={340} y={165}>
          dev-main
        </text>
      </g>
      <g className={styles.dev}>
        {route(ENTRY.map(mirrorPoint), "standby")}
        {route(TO_MAIN.map(mirrorPoint), "standby")}
        {route(TO_BACKUP.map(mirrorPoint), "standby")}
      </g>
      <g {...part("dev", "dev-backup")}>
        <Box {...mirrorBox(BACKUP)} />
        <text className={styles.label} x={625} y={428} textAnchor="end">
          dev-backup
        </text>
      </g>
      <g {...part("dev", "dev-proxy")}>
        <Box {...mirrorBox(PROXY)} />
        <text className={styles.label} x={410} y={480} textAnchor="end">
          dev-proxy
        </text>
      </g>
      {children}
    </svg>
  );
};
