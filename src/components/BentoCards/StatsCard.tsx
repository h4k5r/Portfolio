"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";

export const StatsCard: React.FC = () => {
  const displayStats = portfolioData.personal.stats;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#101215",
        borderLeft: { md: "1px solid #22262C" },
        borderTop: { xs: "1px solid #22262C", md: "none" },
      }}
    >
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 2,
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
          Platform snapshot
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        {displayStats.map((stat, idx) => (
          <Box
            key={stat.value}
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              px: { xs: 2, sm: 3 },
              py: { xs: 2, md: 3 },
              borderBottom:
                idx < displayStats.length - 1 ? "1px solid #22262C" : "none",
            }}
          >
            <Typography
              className="tabular-nums"
              sx={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: stat.highlight ? "#4C8DFF" : "#F2F4F7",
                lineHeight: 1.2,
                mb: 0.5,
              }}
            >
              {stat.value}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                color: "#8E95A0",
                lineHeight: 1.4,
              }}
            >
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
