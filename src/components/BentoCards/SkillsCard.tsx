"use client";

import React from "react";
import { Typography, Box, Chip } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";

export const SkillsCard: React.FC = () => {
  const coreCategories = portfolioData.skills.slice(0, 4);
  const supportingCategories = portfolioData.skills.slice(4);

  return (
    <Box>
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
          Capabilities matrix
        </Typography>
        <Typography
          id="capabilities-heading"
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
          Technical specializations
        </Typography>
      </Box>

      {/* Core Platform Sub-header */}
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
          Core platform and infrastructure
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
          gap: "1px",
          bgcolor: "#22262C",
          borderBottom: "1px solid #22262C",
        }}
      >
        {coreCategories.map((cat) => (
          <Box
            key={cat.category}
            sx={{
              p: { xs: 2, sm: 3 },
              bgcolor: "#101215",
              borderTop: "2px solid #4C8DFF",
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontFamily: "var(--font-geist), sans-serif",
                fontSize: "1rem",
                fontWeight: 500,
                color: "#F2F4F7",
                mb: 2,
              }}
            >
              {cat.category}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {cat.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  size="small"
                  sx={{
                    bgcolor: "#0A0B0D",
                    borderColor: "#343A44",
                    color: "#F2F4F7",
                    borderRadius: 0,
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Supporting Sub-header */}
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
          Supporting engineering
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: "1px",
          bgcolor: "#22262C",
        }}
      >
        {supportingCategories.map((cat) => (
          <Box
            key={cat.category}
            sx={{
              p: { xs: 2, sm: 3 },
              bgcolor: "#0A0B0D",
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontFamily: "var(--font-geist), sans-serif",
                fontSize: "1rem",
                fontWeight: 500,
                color: "#C8CDD5",
                mb: 2,
              }}
            >
              {cat.category}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {cat.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  size="small"
                  sx={{
                    bgcolor: "#101215",
                    borderColor: "#22262C",
                    color: "#C8CDD5",
                    borderRadius: 0,
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
