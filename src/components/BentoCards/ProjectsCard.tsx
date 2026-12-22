"use client";

import React from "react";
import { Typography, Box, Chip } from "@mui/material";
import {
  portfolioData,
  ProjectItem,
  PLATFORM_PROJECT_IDS,
  WORKLOAD_PROJECT_IDS,
} from "@/data/portfolioData";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const STATUS_META: Record<
  ProjectItem["status"],
  { dot: string; label: string }
> = {
  PROD: { dot: "#34B27B", label: "Production" },
  "R&D SPIKE": { dot: "#4C8DFF", label: "R&D spike" },
  POC: { dot: "#8E95A0", label: "PoC" },
  ALPHA: { dot: "#8E95A0", label: "Alpha" },
};

const ProjectCell: React.FC<{ proj: ProjectItem; featured?: boolean }> = ({
  proj,
  featured = false,
}) => {
  const statusMeta = STATUS_META[proj.status];
  return (
    <Box
      id={`system-${proj.id}`}
      sx={{
        scrollMarginTop: { xs: 68, md: 76 },
        p: { xs: 2, sm: 3 },
        bgcolor: featured ? "#101215" : "#0A0B0D",
        borderTop:
          proj.status === "PROD" && featured
            ? "2px solid #34B27B"
            : proj.status === "R&D SPIKE" && featured
              ? "2px solid #4C8DFF"
              : featured
                ? "2px solid #343A44"
                : "2px solid transparent",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        transition: `background-color 150ms ${EASE}`,
        "&:hover": {
          bgcolor: "#16191D",
        },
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
