"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Typography, Box, Chip } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import {
  portfolioData,
  ProjectItem,
  PLATFORM_PROJECT_IDS,
  WORKLOAD_PROJECT_IDS,
} from "@/data/portfolioData";
import type { ClusterTopologySpec } from "@/data/clusterTopologies";

const ClusterThumbnail3D = dynamic(
  () =>
    import("@/components/ClusterExplorer3D/ClusterThumbnail3D").then(
      (mod) => mod.ClusterThumbnail3D
    ),
  { ssr: false }
);

const EXPLORER_ROUTES = new Set(["self-managed-k8s", "ha-cluster-evaluation"]);

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const STATUS_META: Record<
  ProjectItem["status"],
  { dot: string; label: string }
> = {
  PROD: { dot: "#34B27B", label: "Production" },
  EVALUATION: { dot: "#4C8DFF", label: "Evaluation" },
  POC: { dot: "#8E95A0", label: "PoC" },
  ALPHA: { dot: "#8E95A0", label: "Alpha" },
};

const ProjectCell: React.FC<{ proj: ProjectItem; featured?: boolean }> = ({
  proj,
  featured = false,
}) => {
  const statusMeta = STATUS_META[proj.status];
  const has3D = EXPLORER_ROUTES.has(proj.id);

  return (
    <Box
      id={`system-${proj.id}`}
      sx={{
        scrollMarginTop: { xs: 68, md: 76 },
        bgcolor: featured ? "#101215" : "#0A0B0D",
        borderTop:
          proj.status === "PROD" && featured
            ? "2px solid #34B27B"
            : proj.status === "EVALUATION" && featured
              ? "2px solid #4C8DFF"
              : featured
                ? "2px solid #343A44"
                : "2px solid transparent",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: `background-color 150ms ${EASE}`,
        "&:hover": {
          bgcolor: "#16191D",
        },
      }}
    >
      {has3D && (
        <Box
          component={Link}
          href={`/systems/${proj.id}`}
          aria-label={`Open interactive 3D architecture for ${proj.title}`}
          sx={{
            display: "block",
            width: "100%",
            height: 184,
            bgcolor: "#0A0B0D",
            borderBottom: "1px solid #22262C",
            cursor: "pointer",
          }}
        >
          <ClusterThumbnail3D slug={proj.id as ClusterTopologySpec["slug"]} />
        </Box>
      )}

      <Box
        sx={{
          p: { xs: 2, sm: 3 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexGrow: 1,
        }}
      >
        <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mb: 2,
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#C8CDD5",
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{ width: 6, height: 6, bgcolor: statusMeta.dot, flexShrink: 0 }}
            />
            <span>{statusMeta.label}</span>
          </Box>
          <Typography
            className="tabular-nums"
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
            }}
          >
            {proj.organization} · {proj.period}
          </Typography>
        </Box>

        <Typography
          variant="h3"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: featured ? "1.125rem" : "1.0625rem",
            fontWeight: 500,
            letterSpacing: 0,
            color: "#F2F4F7",
            lineHeight: 1.3,
            mb: 0.5,
          }}
        >
          {proj.title}
        </Typography>

        <Typography
          variant="subtitle2"
          sx={{
            color: "#8E95A0",
            fontWeight: 400,
            fontSize: "0.75rem",
            mb: 2,
            fontFamily: "var(--font-geist-mono), monospace",
          }}
        >
          {proj.subtitle}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#C8CDD5",
            fontSize: "0.875rem",
            lineHeight: 1.6,
            mb: 2,
          }}
        >
          {proj.description}
        </Typography>

        <Box
          component="ul"
          sx={{
            pl: 2,
            mb: 3,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          {proj.highlights.map((hl) => (
            <Typography
              key={hl}
              component="li"
              variant="body2"
              sx={{
                color: "#8E95A0",
                fontSize: "0.8125rem",
                lineHeight: 1.5,
              }}
            >
              {hl}
            </Typography>
          ))}
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {proj.technologies.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              sx={{
                bgcolor: "#0A0B0D",
                color: "#C8CDD5",
                border: "1px solid #22262C",
                borderRadius: 0,
              }}
            />
          ))}
        </Box>

        {EXPLORER_ROUTES.has(proj.id) && (
          <Box
            component={Link}
            href={`/systems/${proj.id}`}
            sx={{
              pt: 2,
              borderTop: "1px solid #22262C",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 40,
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#4C8DFF",
              transition: `color 150ms ${EASE}`,
              "&:hover": {
                color: "#6BA3FF",
              },
            }}
          >
            <span>View 3D architecture</span>
            <ArrowOutwardIcon sx={{ fontSize: 16 }} />
          </Box>
        )}
      </Box>
      </Box>
    </Box>
  );
};

export const ProjectsCard: React.FC = () => {
  const { projects } = portfolioData;

  const platformProjects = PLATFORM_PROJECT_IDS.map((id) =>
    projects.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  const workloadProjects = WORKLOAD_PROJECT_IDS.map((id) =>
    projects.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 3, md: 4 },
          borderBottom: "1px solid #22262C",
        }}
      >
        <Typography
          variant="overline"
          sx={{ display: "block", color: "#4C8DFF", mb: 1 }}
        >
          Systems and architectures
        </Typography>
        <Typography
          id="systems-heading"
          variant="h2"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "1.5rem", sm: "1.875rem", md: "2rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          Platform infrastructure and workloads
        </Typography>
      </Box>

      {/* Primary Sub-header */}
      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
          py: 1.5,
          bgcolor: "#0E1013",
          borderBottom: "1px solid #22262C",
        }}
      >
        <Typography
          sx={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            fontWeight: 400,
            color: "#8E95A0",
          }}
        >
          Platform and infrastructure systems
        </Typography>
      </Box>

      {/* 3-col Collapsed Hairline Matrix */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" },
          gap: "1px",
          bgcolor: "#22262C",
          borderBottom: "1px solid #22262C",
        }}
      >
        {platformProjects.map((proj) => (
          <ProjectCell key={proj.id} proj={proj} featured />
        ))}
      </Box>

      {/* Secondary Sub-header */}
      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
          py: 1.5,
          bgcolor: "#0E1013",
          borderBottom: "1px solid #22262C",
        }}
      >
        <Typography
          sx={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            fontWeight: 400,
            color: "#8E95A0",
          }}
        >
          Modernized workloads
        </Typography>
      </Box>

      {/* 2-col Collapsed Hairline Matrix */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
          gap: "1px",
          bgcolor: "#22262C",
        }}
      >
        {workloadProjects.map((proj) => (
          <ProjectCell key={proj.id} proj={proj} />
        ))}
      </Box>
    </Box>
  );
};
