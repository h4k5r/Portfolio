"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";

export const EducationCard: React.FC = () => {
  const { education } = portfolioData;

  return (
    <Box
      component="section"
      aria-labelledby="education-heading"
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#101215",
        borderLeft: { md: "1px solid #22262C" },
      }}
    >
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 3, md: 4 },
          borderBottom: "1px solid #22262C",
        }}
      >
        <Typography
          variant="overline"
          sx={{ display: "block", color: "#8E95A0", mb: 1 }}
        >
          Academic background
        </Typography>
        <Typography
          id="education-heading"
          variant="h2"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "1.375rem", sm: "1.625rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.02em",
          }}
        >
          Education
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
        {education.map((edu, idx) => (
          <Box
            key={edu.institution}
            sx={{
              px: { xs: 2, sm: 3 },
              py: 3,
              borderBottom:
                idx < education.length - 1 ? "1px solid #22262C" : "none",
              flex: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "baseline" },
                gap: 0.5,
                mb: 0.5,
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontFamily: "var(--font-geist), sans-serif",
                  fontSize: "1.0625rem",
                  fontWeight: 500,
                  color: "#F2F4F7",
                }}
              >
                {edu.institution}
              </Typography>
              <Typography
                className="tabular-nums"
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  fontWeight: 400,
                  color: "#8E95A0",
                }}
              >
                {edu.period}
              </Typography>
            </Box>

            <Typography
              sx={{
                color: "#4C8DFF",
                fontWeight: 400,
                fontSize: "0.875rem",
                fontFamily: "var(--font-geist-mono), monospace",
                mb: 0.5,
              }}
            >
              {edu.degree}
            </Typography>

            <Typography
              sx={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.75rem",
                color: "#8E95A0",
                mb: 1.5,
              }}
            >
              {edu.location}
            </Typography>

            {edu.details.map((detail) => (
              <Typography
                key={detail}
                variant="body2"
                sx={{
                  color: "#C8CDD5",
                  fontSize: "0.875rem",
                  lineHeight: 1.6,
                }}
              >
                {detail}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
