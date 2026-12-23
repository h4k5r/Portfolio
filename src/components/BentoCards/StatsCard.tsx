"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";

export const StatsCard: React.FC = () => {
  const displayStats = portfolioData.personal.stats;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          md: "repeat(4, 1fr)",
        },
        gap: "1px",
        bgcolor: "#22262C",
        borderTop: "1px solid #22262C",
      }}
    >
      {displayStats.map((stat) => (
        <Box
          key={stat.value}
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 2, md: 3 },
            bgcolor: "#101215",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            className="tabular-nums"
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: { xs: "1.125rem", sm: "1.375rem" },
              fontWeight: 500,
              letterSpacing: "-0.01em",
              color: stat.highlight ? "#4C8DFF" : "#F2F4F7",
              lineHeight: 1.25,
              mb: 0.5,
            }}
          >
            {stat.value}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.8125rem",
              color: "#8E95A0",
              lineHeight: 1.4,
            }}
          >
            {stat.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};
