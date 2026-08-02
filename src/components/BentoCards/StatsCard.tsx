"use client";

import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";
import EqualizerIcon from "@mui/icons-material/Equalizer";

export const StatsCard: React.FC = () => {
  // Curated high-signal infrastructure metrics for Platform Engineering & Quant Trading recruiters
  // Derived directly from candidate's STFC baremetal K8s, GitOps, and 3-zone cluster achievements
  const displayStats = [
    { value: "3.5+", label: "Years Experience (STFC)", highlight: true },
    { value: "100% On-Prem", label: "Production Baremetal K8s", highlight: false },
    { value: "3-Zone HA", label: "Multi-Hypervisor Failover", highlight: false },
    { value: "eBPF / GitOps", label: "Cilium Mesh • ArgoCD • LGTM", highlight: true },
  ];

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        p: 0,
        border: "1px solid rgba(240, 243, 246, 0.08)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, md: 2.5 },
          py: 1,
          borderBottom: "1px solid rgba(240, 243, 246, 0.06)",
          background: "rgba(13, 17, 23, 0.4)",
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "0.72rem",
          color: "#8B949E",
        }}
      >
        <span>// [01. METRICS]</span>
        <span style={{ color: "#3FB950" }}>● LIVE TELEMETRY</span>
      </Box>

      <CardContent
        sx={{
          p: { xs: 2, md: 3 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flexGrow: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
            color: "#D29922",
          }}
        >
          <EqualizerIcon fontSize="small" />
          <Typography
            variant="h6"
            className="font-display"
            sx={{
              fontSize: "0.85rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#D29922",
            }}
          >
            Engineering Impact
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: { xs: 1.5, sm: 2.5 },
          }}
        >
          {displayStats.map((stat, idx) => (
            <Box
              key={idx}
              sx={{
                p: { xs: 1.75, sm: 2.25 },
                borderRadius: 2,
                backgroundColor: "rgba(13, 17, 23, 0.75)",
                border: "1px solid rgba(240, 243, 246, 0.1)",
                transition: "all 0.2s ease",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                "&:hover": {
                  borderColor: "rgba(210, 153, 34, 0.5)",
                  backgroundColor: "rgba(210, 153, 34, 0.1)",
                },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: { xs: "1.05rem", sm: "1.15rem", md: "1.22rem" },
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: stat.highlight ? "#D29922" : "#F0F3F6",
                  mb: 0.75,
                  lineHeight: 1.25,
                  wordBreak: "normal",
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: "0.82rem", sm: "0.85rem" },
                  color: "#C9D1D9",
                  fontWeight: 600,
                  lineHeight: 1.4,
                  fontFamily: "var(--font-jakarta), sans-serif",
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
