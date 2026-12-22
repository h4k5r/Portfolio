"use client";

import React from "react";
import { Typography, Box, Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { portfolioData } from "@/data/portfolioData";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const HeroCard: React.FC = () => {
  const { name, title, organization, location, summary, linkedin } =
    portfolioData.personal;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: { xs: 3, md: 4 },
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        bgcolor: "#0A0B0D",
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
            mb: 3,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#8E95A0",
          }}
        >
          <Box component="span" sx={{ color: "#4C8DFF", fontWeight: 500 }}>
            {organization}
          </Box>
          <Box component="span" aria-hidden="true" sx={{ color: "#343A44" }}>
            /
          </Box>
          <Box component="span">{location}</Box>
        </Box>

        <Typography
          variant="h1"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "2.25rem", sm: "3rem", md: "3.5rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
            mb: 1.5,
          }}
        >
          {name}
        </Typography>

        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1rem", sm: "1.125rem" },
            color: "#4C8DFF",
            fontWeight: 400,
            fontFamily: "var(--font-geist-mono), monospace",
            letterSpacing: 0,
            mb: 2,
          }}
        >
          {title}
        </Typography>

        <Box
          component="a"
          href="#certifications"
          sx={{
            display: "inline-flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1,
            mb: 3,
            px: 1.5,
            py: 0.75,
            border: "1px solid #22262C",
            bgcolor: "#101215",
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#C8CDD5",
            transition: `border-color 150ms ${EASE}`,
            "&:hover": {
              borderColor: "#4C8DFF",
            },
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{ width: 6, height: 6, bgcolor: "#34B27B", flexShrink: 0 }}
          />
          <Box component="span" sx={{ color: "#F2F4F7", fontWeight: 500 }}>
            Kubestronaut
          </Box>
          <Box component="span" aria-hidden="true" sx={{ color: "#343A44" }}>
            ·
          </Box>
          <Box component="span" sx={{ color: "#8E95A0" }}>
            CKA · CKAD · CKS · KCSA · KCNA
          </Box>
        </Box>

        <Typography
          variant="body1"
          sx={{
            color: "#C8CDD5",
            fontSize: { xs: "0.9375rem", sm: "1rem" },
            lineHeight: 1.65,
            maxWidth: "62ch",
          }}
        >
          {summary}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 1.5,
        }}
      >
        <Button
          variant="contained"
          href="#architecture"
          sx={{
            bgcolor: "#4C8DFF",
            color: "#0A0B0D",
            fontWeight: 500,
            minHeight: 48,
            px: 3,
            borderRadius: 0,
            width: { xs: "100%", sm: "auto" },
            "&:hover": {
              bgcolor: "#6BA3FF",
            },
          }}
        >
          Explore stack
        </Button>

        <Button
          component="a"
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          variant="outlined"
          startIcon={<LinkedInIcon sx={{ fontSize: "18px !important" }} />}
          sx={{
            borderColor: "#343A44",
            color: "#F2F4F7",
            fontWeight: 500,
            minHeight: 48,
            px: 2.5,
            borderRadius: 0,
            width: { xs: "100%", sm: "auto" },
            "&:hover": {
              borderColor: "#4C8DFF",
              bgcolor: "#16191D",
            },
          }}
        >
          Connect on LinkedIn
        </Button>
      </Box>
    </Box>
  );
};
