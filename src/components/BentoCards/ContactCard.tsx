"use client";

import React from "react";
import { Typography, Box, Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { portfolioData } from "@/data/portfolioData";

export const ContactCard: React.FC = () => {
  const { linkedin, location } = portfolioData.personal;

  return (
    <Box
      sx={{
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        gap: 3,
        bgcolor: "#0A0B0D",
      }}
    >
      <Box sx={{ maxWidth: "560px" }}>
        <Typography
          variant="overline"
          sx={{ display: "block", color: "#4C8DFF", mb: 1 }}
        >
          Contact
        </Typography>
        <Typography
          id="contact-heading"
          variant="h2"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "1.5rem", sm: "1.875rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.02em",
            mb: 1,
          }}
        >
          Connect
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#C8CDD5",
            fontSize: "0.9375rem",
            lineHeight: 1.6,
          }}
        >
          Platform engineering, bare-metal Kubernetes, GitOps, and distributed
          systems. Based in {location}. LinkedIn DMs are the fastest way to
          reach me.
        </Typography>
      </Box>

      <Button
        component="a"
        href={linkedin}
        target="_blank"
        rel="noreferrer"
        variant="contained"
        startIcon={<LinkedInIcon sx={{ fontSize: "18px !important" }} />}
        sx={{
          bgcolor: "#4C8DFF",
          color: "#0A0B0D",
          fontWeight: 500,
          minHeight: 48,
          px: 3.5,
          borderRadius: 0,
          width: { xs: "100%", sm: "auto" },
          whiteSpace: "nowrap",
          "&:hover": {
            bgcolor: "#6BA3FF",
          },
        }}
      >
        LinkedIn profile
      </Button>
    </Box>
  );
};
