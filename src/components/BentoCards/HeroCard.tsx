"use client";

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import TerminalIcon from "@mui/icons-material/Terminal";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { portfolioData } from "@/data/portfolioData";

export const HeroCard: React.FC = () => {
  const { name, title, organization, location, summary, linkedin, email } =
    portfolioData.personal;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 0,
        background:
          "linear-gradient(180deg, rgba(22, 27, 34, 0.95) 0%, rgba(13, 17, 23, 0.95) 100%)",
        border: "1px solid rgba(240, 243, 246, 0.12)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Visual Accent Glow */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(210, 153, 34, 0.12) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      {/* Top Meta Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, md: 3 },
          py: 1,
          borderBottom: "1px solid rgba(240, 243, 246, 0.08)",
          background: "rgba(13, 17, 23, 0.4)",
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "0.75rem",
          color: "#8B949E",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TerminalIcon sx={{ fontSize: "1rem", color: "#D29922" }} />
          <span>// [SYSTEM.ARCHITECT_PROFILE]</span>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "#3FB950",
              boxShadow: "0 0 8px #3FB950",
            }}
          />
          <span style={{ color: "#3FB950", fontWeight: 600 }}>
            CLEARANCE: VERIFIED
          </span>
        </Box>
      </Box>

      <CardContent
        sx={{
          p: { xs: 2.5, sm: 3, md: 4 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexGrow: 1,
          gap: 3,
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1.5,
              mb: 2,
            }}
          >
            <Chip
              icon={<LocationOnIcon sx={{ fontSize: "0.9rem !important" }} />}
              label={location}
              size="small"
              sx={{
                bgcolor: "rgba(240, 243, 246, 0.06)",
                color: "#F0F3F6",
                borderColor: "rgba(240, 243, 246, 0.15)",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontWeight: 600,
              }}
              variant="outlined"
            />
            <Chip
              label={`SYSTEMS: ${organization}`}
              size="small"
              sx={{
                bgcolor: "rgba(210, 153, 34, 0.12)",
                color: "#D29922",
                borderColor: "rgba(210, 153, 34, 0.4)",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontWeight: 700,
              }}
              variant="outlined"
            />
          </Box>

          <Typography
            variant="h1"
            className="font-display"
            sx={{
              fontSize: { xs: "2rem", sm: "2.6rem", md: "3.2rem" },
              fontWeight: 800,
              color: "#F0F3F6",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              mb: 1,
            }}
          >
            {name}
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
              color: "#D29922",
              fontWeight: 600,
              fontFamily: "var(--font-jetbrains-mono), monospace",
              mb: 2.5,
            }}
          >
            {`> ${title}`}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#8B949E",
              fontSize: { xs: "0.95rem", sm: "1.05rem" },
              lineHeight: 1.7,
              maxWidth: "680px",
              fontFamily: "var(--font-jakarta), sans-serif",
            }}
          >
            {summary}
          </Typography>
        </Box>

        {/* Action Callouts & Social Protocols */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: { xs: "stretch", sm: "center" },
            gap: 1.5,
            mt: "auto",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            href="#projects"
            sx={{
              bgcolor: "#D29922",
              color: "#0D1117",
              fontWeight: 700,
              minHeight: 44,
              width: { xs: "100%", sm: "auto" },
              fontFamily: "var(--font-jetbrains-mono), monospace",
              "&:hover": {
                bgcolor: "#E3B341",
              },
            }}
          >
            Explore Architectures
          </Button>

          <Button
            variant="outlined"
            href="#contact"
            sx={{
              borderColor: "rgba(240, 243, 246, 0.25)",
              color: "#F0F3F6",
              fontWeight: 600,
              minHeight: 44,
              width: { xs: "100%", sm: "auto" },
              fontFamily: "var(--font-jetbrains-mono), monospace",
              "&:hover": {
                borderColor: "#D29922",
                bgcolor: "rgba(210, 153, 34, 0.12)",
              },
            }}
          >
            Get In Touch
          </Button>

          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "space-between", sm: "flex-end" },
              alignItems: "center",
              width: { xs: "100%", sm: "auto" },
              ml: { xs: 0, sm: "auto" },
              pt: { xs: 0.5, sm: 0 },
            }}
          >
            <Tooltip title="GitHub">
              <IconButton
                component="a"
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                sx={{
                  color: "#8B949E",
                  minWidth: 44,
                  minHeight: 44,
                  "&:hover": { color: "#D29922", bgcolor: "rgba(210,153,34,0.12)" },
                }}
                aria-label="GitHub Profile"
              >
                <GitHubIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="LinkedIn Profile">
              <IconButton
                component="a"
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                sx={{
                  color: "#8B949E",
                  minWidth: 44,
                  minHeight: 44,
                  "&:hover": { color: "#F0F3F6", bgcolor: "rgba(240,243,246,0.08)" },
                }}
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Email Hariharan">
              <IconButton
                component="a"
                href={`mailto:${email}`}
                sx={{
                  color: "#8B949E",
                  minWidth: 44,
                  minHeight: 44,
                  "&:hover": { color: "#D29922", bgcolor: "rgba(210,153,34,0.12)" },
                }}
                aria-label="Send Email"
              >
                <EmailIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
