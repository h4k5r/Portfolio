"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { portfolioData } from "@/data/portfolioData";

const EXPLORER_ROUTES = new Set(["self-managed-k8s", "ha-cluster-evaluation"]);

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const LAYER_ORDER = [
  "compute",
  "networking",
  "gitops",
  "observability",
  "workloads",
] as const;

const STATUS_DOT: Record<string, string> = {
  PROD: "#34B27B",
  EVALUATION: "#4C8DFF",
  POC: "#8E95A0",
  ALPHA: "#8E95A0",
};

export const PlatformTopology: React.FC = () => {
  const { architectureLayers, foundations, projects } = portfolioData;

  const orderedLayers = LAYER_ORDER.map((id) =>
    architectureLayers.find((layer) => layer.id === id)
  ).filter((layer): layer is NonNullable<typeof layer> => Boolean(layer));

  return (
    <Box>
      {/* Band Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 3, md: 4 },
          borderBottom: "1px solid #22262C",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "flex-end" },
          gap: 1.5,
        }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{ display: "block", color: "#4C8DFF", mb: 1 }}
          >
            Platform architecture
          </Typography>
          <Typography
            id="architecture-heading"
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
            Infrastructure stack
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: "#8E95A0",
            fontSize: "0.875rem",
            maxWidth: "380px",
            lineHeight: 1.55,
          }}
        >
          From compute, storage, and stateful operators up to hosted workloads.
        </Typography>
      </Box>

      {/* Column Labels (Desktop) */}
      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "minmax(0, 260px) minmax(0, 1fr) minmax(0, 260px)",
          gap: 3,
          px: 4,
          py: 1.5,
          bgcolor: "#0E1013",
          borderBottom: "1px solid #22262C",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.75rem",
          fontWeight: 400,
          color: "#8E95A0",
        }}
      >
        <span>Layer</span>
        <span>Components</span>
        <span>Related systems</span>
      </Box>

      {/* 5-Row Architectural Table */}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {orderedLayers.map((layer, idx) => {
          const stepNumber = String(idx + 1).padStart(2, "0");
          const relatedProjects = projects.filter((item) =>
            layer.projectIds.includes(item.id)
          );

          return (
            <Box
              key={layer.id}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "minmax(0, 260px) minmax(0, 1fr) minmax(0, 260px)",
                },
                gap: { xs: 2, md: 3 },
                alignItems: "start",
                px: { xs: 2, sm: 3, md: 4 },
                py: 3,
                borderBottom:
                  idx < orderedLayers.length - 1 ? "1px solid #22262C" : "none",
                bgcolor: idx % 2 === 0 ? "#0A0B0D" : "#101215",
                transition: `background-color 150ms ${EASE}`,
                "&:hover": {
                  bgcolor: "#16191D",
                },
              }}
            >
              {/* Column 1: Layer Index, Name & Summary */}
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 1,
                  }}
                >
                  <Box
                    component="span"
                    className="tabular-nums"
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      color: "#4C8DFF",
                    }}
                  >
                    {stepNumber}
                  </Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: "var(--font-geist), sans-serif",
                      fontSize: "1rem",
                      fontWeight: 500,
                      letterSpacing: 0,
                      color: "#F2F4F7",
                    }}
                  >
                    {layer.name}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#8E95A0",
                    fontSize: "0.875rem",
                    lineHeight: 1.5,
                    maxWidth: "34ch",
                  }}
                >
                  {layer.summary}
                </Typography>
              </Box>

              {/* Column 2: Tools / Components */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {layer.nodes.map((node) => (
                  <Box
                    key={node}
                    component="span"
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#C8CDD5",
                      bgcolor: "#0A0B0D",
                      border: "1px solid #22262C",
                      px: 1.5,
                      py: 0.5,
                      lineHeight: 1.4,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {node}
                  </Box>
                ))}
              </Box>

              {/* Column 3: Direct Links to Related Systems */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {relatedProjects.map((proj) => (
                  <Box
                    key={proj.id}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 1,
                      minHeight: { xs: 44, md: "auto" },
                      py: { xs: 0.5, md: 0 },
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      lineHeight: 1.45,
                      color: "#C8CDD5",
                      width: "100%",
                      borderBottom: {
                        xs: "1px solid rgba(34, 38, 44, 0.7)",
                        md: "none",
                      },
                      "&:last-of-type": {
                        borderBottom: "none",
                      },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ display: "inline-flex", flexDirection: "column", gap: 0.5 }}
                    >
                      <Box
                        component="a"
                        href={`#system-${proj.id}`}
                        sx={{
                          color: "#C8CDD5",
                          transition: `color 150ms ${EASE}`,
                          "&:hover": { color: "#4C8DFF" },
                        }}
                      >
                        {proj.title}
                      </Box>
                      <Box
                        component="span"
                        sx={{
                          display: "inline-flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          gap: 1,
                          fontSize: "0.75rem",
                          color: "#8E95A0",
                        }}
                      >
                        <Box
                          component="span"
                          sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}
                        >
                          <Box
                            component="span"
                            aria-hidden="true"
                            sx={{
                              width: 6,
                              height: 6,
                              bgcolor: STATUS_DOT[proj.status] ?? "#8E95A0",
                              flexShrink: 0,
                            }}
                          />
                          <span>
                            {proj.status === "PROD"
                              ? "Production"
                              : proj.status === "EVALUATION"
                                ? "Evaluation"
                                : "PoC"}
                          </span>
                        </Box>
                        {EXPLORER_ROUTES.has(proj.id) && (
                          <Box
                            component={Link}
                            href={`/systems/${proj.id}`}
                            sx={{
                              color: "#4C8DFF",
                              transition: `color 150ms ${EASE}`,
                              "&:hover": { color: "#6BA3FF" },
                            }}
                          >
                            3D view
                          </Box>
                        )}
                      </Box>
                    </Box>
                    <ArrowOutwardIcon
                      sx={{
                        fontSize: 16,
                        color: "#8E95A0",
                        flexShrink: 0,
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Languages and operating systems used across every layer */}
      <Box
        component="dl"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2,
          px: { xs: 2, sm: 3, md: 4 },
          py: 3,
          m: 0,
          borderTop: "1px solid #22262C",
        }}
      >
        {foundations.map((item) => (
          <Box key={item.label}>
            <Typography
              component="dt"
              sx={{ fontSize: "0.875rem", color: "#8E95A0", mb: 0.5 }}
            >
              {item.label}
            </Typography>
            <Typography
              component="dd"
              sx={{ fontSize: "0.9375rem", color: "#F2F4F7", m: 0 }}
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
