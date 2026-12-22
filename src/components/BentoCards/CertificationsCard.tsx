"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { portfolioData } from "@/data/portfolioData";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const CertificationsCard: React.FC = () => {
  const { certifications } = portfolioData;

  return (
    <Box
      component="section"
      id="certifications"
      aria-labelledby="certifications-heading"
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#0A0B0D",
      }}
    >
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
          CNCF / Linux Foundation
        </Typography>
        <Typography
          id="certifications-heading"
          variant="h2"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "1.375rem", sm: "1.625rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.02em",
          }}
        >
          Certifications
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
        {certifications.map((cert, idx) => (
          <Box
            key={cert.name}
            sx={{
              px: { xs: 2, sm: 3, md: 4 },
              py: 2,
              borderBottom:
                idx < certifications.length - 1
                  ? "1px solid #22262C"
                  : { xs: "1px solid #22262C", md: "none" },
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 1, sm: 2 },
              bgcolor: idx === 0 ? "#101215" : "transparent",
              transition: `background-color 150ms ${EASE}`,
              "&:hover": {
                bgcolor: "#16191D",
              },
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: idx === 0 ? "1rem" : "0.9375rem",
                  color: idx === 0 ? "#4C8DFF" : "#F2F4F7",
                  lineHeight: 1.35,
                }}
              >
                {cert.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.8125rem",
                  color: "#8E95A0",
                  mt: 0.5,
                }}
              >
                {cert.issuer}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "row", sm: "column" },
                flexWrap: "wrap",
                alignItems: { xs: "center", sm: "flex-end" },
                gap: { xs: 1.5, sm: 0.5 },
                flexShrink: 0,
              }}
            >
              {cert.verificationId && (
                <Typography
                  component="span"
                  className="tabular-nums"
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: "#34B27B",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cert.verificationId}
                </Typography>
              )}

              <Box
                component="a"
                href={cert.credlyUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Verify ${cert.name} on Credly`}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  minHeight: { xs: 36, sm: "auto" },
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  fontWeight: 400,
                  color: "#C8CDD5",
                  whiteSpace: "nowrap",
                  textDecoration: "underline",
                  textDecorationColor: "#343A44",
                  textUnderlineOffset: "3px",
                  transition: `color 150ms ${EASE}, text-decoration-color 150ms ${EASE}`,
                  "&:hover": {
                    color: "#4C8DFF",
                    textDecorationColor: "#4C8DFF",
                  },
                }}
              >
                <span>Verify on Credly</span>
                <ArrowOutwardIcon sx={{ fontSize: 16, color: "#8E95A0" }} />
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
