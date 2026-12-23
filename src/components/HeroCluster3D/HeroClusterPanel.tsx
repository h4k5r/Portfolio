"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, Typography } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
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

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const HeroClusterPanel: React.FC = () => {
  const [hovered, setHovered] = useState<HeroClusterInfo | null>(null);
  const router = useRouter();

  const handleSelectCluster = (clusterId: string) => {
    router.push(`/systems/self-managed-k8s?cluster=${encodeURIComponent(clusterId)}`);
  };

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
          <Box
            component="span"
            aria-hidden="true"
            sx={{ width: 6, height: 6, bgcolor: "#8E95A0", ml: 0.5 }}
          />
          <span>dev</span>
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
        <HeroCluster3D
          onHoverChange={setHovered}
          onSelectCluster={handleSelectCluster}
        />
      </Box>

      {/* Bottom Status Readout + Direct Explorer Link */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          height: 48,
          borderTop: "1px solid #22262C",
          display: "flex",
          flexWrap: "nowrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          overflow: "hidden",
        }}
      >
        {hovered ? (
          <Box
            title={`${hovered.label} — ${hovered.role}`}
            sx={{
              display: "flex",
              flexWrap: "nowrap",
              alignItems: "center",
              gap: 1,
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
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
            <Box
              component="span"
              sx={{ color: "#F2F4F7", fontWeight: 500, flexShrink: 0 }}
            >
              {hovered.label}
            </Box>
            <Box
              component="span"
              sx={{
                color: "#8E95A0",
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {hovered.role}
            </Box>
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            Click a cluster to explore
          </Typography>
        )}

        <Box
          component={Link}
          href="/systems/self-managed-k8s"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#C8CDD5",
            whiteSpace: "nowrap",
            flexShrink: 0,
            transition: `color 150ms ${EASE}`,
            "&:hover": {
              color: "#4C8DFF",
            },
          }}
        >
          <span>Open 3D explorer</span>
          <ArrowOutwardIcon sx={{ fontSize: 16, color: "#8E95A0" }} />
        </Box>
      </Box>
    </Box>
  );
};
