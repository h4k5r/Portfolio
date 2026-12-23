"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Box, Typography } from "@mui/material";
import type { HeroClusterInfo } from "./HeroCluster3D";

const HeroCluster3D = dynamic(
  () => import("./HeroCluster3D").then((mod) => mod.HeroCluster3D),
  {
    ssr: false,
    loading: () => (
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.75rem",
          color: "#8E95A0",
        }}
      >
        Loading topology…
      </Box>
    ),
  }
);

export const HeroClusterPanel: React.FC = () => {
  const [hovered, setHovered] = useState<HeroClusterInfo | null>(null);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#101215",
        borderLeft: { md: "1px solid #22262C" },
        borderTop: { xs: "1px solid #22262C", md: "none" },
        minHeight: { xs: 280, md: 420 },
      }}
    >
      {/* Quiet Top Bar */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.5,
          borderBottom: "1px solid #22262C",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#8E95A0",
          }}
        >
          5-cluster topology
        </Typography>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#8E95A0",
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{ width: 6, height: 6, bgcolor: "#4C8DFF" }}
          />
          <span>infra</span>
          <Box
            component="span"
            aria-hidden="true"
            sx={{ width: 6, height: 6, bgcolor: "#34B27B", ml: 0.5 }}
          />
          <span>prod</span>
        </Box>
      </Box>

      {/* 3D Canvas Stage */}
      <Box
        sx={{
          position: "relative",
          flex: 1,
          minHeight: { xs: 240, md: 320 },
          width: "100%",
        }}
      >
        <HeroCluster3D onHoverChange={setHovered} />
      </Box>

      {/* Quiet Bottom Status Readout */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.5,
          borderTop: "1px solid #22262C",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          minHeight: 44,
        }}
      >
        {hovered ? (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1,
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              minWidth: 0,
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 6,
                height: 6,
                bgcolor: hovered.accent,
                flexShrink: 0,
              }}
            />
            <Box component="span" sx={{ color: "#F2F4F7", fontWeight: 500 }}>
              {hovered.label}
            </Box>
            <Box component="span" sx={{ color: "#8E95A0" }}>
              {hovered.role}
            </Box>
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
            }}
          >
            Hover a cluster to inspect
          </Typography>
        )}
      </Box>
    </Box>
  );
};
