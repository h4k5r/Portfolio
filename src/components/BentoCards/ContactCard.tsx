"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ConnectWithoutContactIcon from "@mui/icons-material/ConnectWithoutContact";
import { portfolioData } from "@/data/portfolioData";

export const ContactCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { email, linkedin, location } = portfolioData.personal;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Card
      id="contact"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 0,
        border: "1px solid rgba(210, 153, 34, 0.25)",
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
        <span>// [06. TELEMETRY &amp; UPLINK HANDSHAKE]</span>
        <span style={{ color: "#3FB950" }}>ONLINE // READY</span>
      </Box>

      <CardContent
        sx={{
          p: { xs: 2, md: 2.5 },
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
            }}
          >
            <ConnectWithoutContactIcon sx={{ color: "#D29922" }} fontSize="small" />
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
              Let&apos;s Connect
            </Typography>
          </Box>

          <Typography
            variant="h3"
            className="font-display"
            sx={{
              fontSize: { xs: "1.5rem", md: "1.8rem" },
              fontWeight: 800,
              color: "#F0F3F6",
              mb: 1,
            }}
          >
            Ready to Build Great Systems?
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#8B949E",
              fontSize: "0.9rem",
              lineHeight: 1.65,
              mb: 3,
              fontFamily: "var(--font-jakarta), sans-serif",
            }}
          >
            Always interested in discussing complex platform engineering,
            baremetal Kubernetes architectures, and full-stack Next.js
            modernizations.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 1.5,
              borderRadius: 2,
              bgcolor: "rgba(13, 17, 23, 0.65)",
              border: "1px solid rgba(240, 243, 246, 0.08)",
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "#6E7681", fontWeight: 600, display: "block", fontFamily: "var(--font-jetbrains-mono), monospace" }}
              >
                DIRECT EMAIL
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#F0F3F6",
                  fontWeight: 600,
                  fontSize: { xs: "0.82rem", sm: "0.88rem" },
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  wordBreak: "break-all",
                }}
              >
                {email}
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              onClick={handleCopyEmail}
              startIcon={
                copied ? (
                  <CheckIcon sx={{ color: "#3FB950" }} />
                ) : (
                  <ContentCopyIcon />
                )
              }
              sx={{
                borderColor: copied
                  ? "#3FB950"
                  : "rgba(240, 243, 246, 0.2)",
                color: copied ? "#3FB950" : "#F0F3F6",
                fontSize: "0.75rem",
                minHeight: 38,
                px: 1.5,
                fontFamily: "var(--font-jetbrains-mono), monospace",
                "&:hover": {
                  borderColor: "#D29922",
                  bgcolor: "rgba(210, 153, 34, 0.08)",
                },
              }}
            >
              {copied ? "Copied!" : "Copy"}
            </Button>
          </Box>

          <Button
            component="a"
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            variant="contained"
            fullWidth
            startIcon={<LinkedInIcon />}
            sx={{
              bgcolor: "#D29922",
              color: "#0D1117",
              fontWeight: 700,
              minHeight: 44,
              fontFamily: "var(--font-jetbrains-mono), monospace",
              "&:hover": {
                bgcolor: "#E3B341",
              },
            }}
          >
            LinkedIn Profile
          </Button>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              pt: 1,
            }}
          >
            <Chip
              label={`🇬🇧 ${location}`}
              size="small"
              sx={{
                bgcolor: "rgba(240, 243, 246, 0.04)",
                color: "#8B949E",
                fontSize: "0.75rem",
                border: "1px solid rgba(240, 243, 246, 0.08)",
              }}
            />
            <Chip
              label="🔒 DIRECT UPLINK VERIFIED"
              size="small"
              sx={{
                bgcolor: "rgba(63, 185, 80, 0.08)",
                color: "#3FB950",
                fontSize: "0.72rem",
                fontWeight: 600,
                border: "1px solid rgba(63, 185, 80, 0.2)",
                fontFamily: "var(--font-jetbrains-mono), monospace",
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
