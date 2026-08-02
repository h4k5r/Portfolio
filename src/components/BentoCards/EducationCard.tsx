"use client";

import React from "react";
import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import { portfolioData } from "@/data/portfolioData";

export const EducationCard: React.FC = () => {
  const { education } = portfolioData;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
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
        <span>// [05. ACADEMIC FOUNDATION]</span>
        <span style={{ color: "#3FB950" }}>VERIFIED // DEGREE</span>
      </Box>

      <CardContent
        sx={{
          p: { xs: 2, md: 2.5 },
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2.5,
          }}
        >
          <SchoolIcon sx={{ color: "#D29922" }} fontSize="small" />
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
            Academic Foundations
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            flexGrow: 1,
            justifyContent: "space-between",
          }}
        >
          {education.map((edu, idx) => (
            <Box
              key={idx}
              sx={{
                p: { xs: 2, md: 2.5 },
                borderRadius: 2,
                bgcolor: "rgba(13, 17, 23, 0.65)",
                border: "1px solid rgba(240, 243, 246, 0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flex: "1 1 0%",
                width: "100%",
                minWidth: 0,
                maxWidth: "100%",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "rgba(210, 153, 34, 0.4)",
                  bgcolor: "rgba(19, 23, 31, 0.8)",
                },
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    mb: 0.8,
                  }}
                >
                  <Typography
                    variant="h4"
                    className="font-display"
                    sx={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#F0F3F6",
                    }}
                  >
                    {edu.institution}
                  </Typography>
                  <Chip
                    label={edu.period}
                    size="small"
                    sx={{
                      bgcolor: "rgba(63, 185, 80, 0.1)",
                      color: "#3FB950",
                      fontWeight: 600,
                      fontSize: "0.7rem",
                      border: "1px solid rgba(63, 185, 80, 0.3)",
                    }}
                  />
                </Box>

                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#D29922",
                    fontWeight: 600,
                    fontSize: "0.84rem",
                    mb: 1,
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                  }}
                >
                  {edu.degree}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ color: "#6E7681", display: "block", mb: 1.5, fontFamily: "var(--font-jetbrains-mono), monospace" }}
                >
                  {edu.location}
                </Typography>

                {edu.details.map((detail, dIdx) => (
                  <Typography
                    key={dIdx}
                    variant="body2"
                    sx={{
                      color: "#8B949E",
                      fontSize: "0.84rem",
                      lineHeight: 1.6,
                      fontFamily: "var(--font-jakarta), sans-serif",
                    }}
                  >
                    {detail}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
