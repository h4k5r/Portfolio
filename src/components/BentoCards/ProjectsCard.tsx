"use client";

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import { portfolioData } from "@/data/portfolioData";

export const ProjectsCard: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <Card
      id="projects"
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
        <span>// [04. ARCHITECTURAL SPIKES &amp; SYSTEMS]</span>
        <span style={{ color: "#D29922" }}>PROD // SPIKES</span>
      </Box>

      <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccountTreeIcon sx={{ color: "#D29922" }} fontSize="small" />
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
              Key Architectures &amp; Systems
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2.5,
            width: "100%",
            alignItems: "stretch",
          }}
        >
          {projects.map((proj) => (
            <Box
              key={proj.id}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  md: "1 1 calc(50% - 10px)",
                },
                width: {
                  xs: "100%",
                  md: "calc(50% - 10px)",
                },
                minWidth: 0,
                maxWidth: "100%",
                p: { xs: 2, md: 2.5 },
                borderRadius: 2,
                bgcolor: "rgba(13, 17, 23, 0.65)",
                border: "1px solid rgba(240, 243, 246, 0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: "rgba(210, 153, 34, 0.45)",
                  bgcolor: "rgba(19, 23, 31, 0.9)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 1.2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <Chip
                      label={proj.tag}
                      size="small"
                      sx={{
                        bgcolor: "rgba(210, 153, 34, 0.12)",
                        borderColor: "rgba(210, 153, 34, 0.35)",
                        color: "#D29922",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    />
                    {(() => {
                      const scaleMetricMap: Record<string, string> = {
                        "baremetal-k8s": "100% ON-PREM BAREMETAL",
                        "visits-modernization": "DUAL SUBDOMAIN ROUTER",
                        "ha-cluster-spike": "3-ZONE OPENSTACK/PROXMOX",
                        "otel-collector": "DISTRIBUTED OTEL PIPELINE",
                      };
                      const scaleLabel = scaleMetricMap[proj.id];
                      return scaleLabel ? (
                        <Chip
                          label={scaleLabel}
                          size="small"
                          sx={{
                            bgcolor: "rgba(63, 185, 80, 0.08)",
                            borderColor: "rgba(63, 185, 80, 0.28)",
                            color: "#3FB950",
                            fontWeight: 700,
                            fontSize: "0.68rem",
                            fontFamily: "var(--font-jetbrains-mono), monospace",
                          }}
                        />
                      ) : null;
                    })()}
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{ color: "#6E7681", fontWeight: 600, fontFamily: "var(--font-jetbrains-mono), monospace" }}
                  >
                    {proj.organization}
                  </Typography>
                </Box>

                <Typography
                  variant="h3"
                  className="font-display"
                  sx={{
                    fontSize: "1.08rem",
                    fontWeight: 700,
                    color: "#F0F3F6",
                    mb: 0.5,
                  }}
                >
                  {proj.title}
                </Typography>

                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#58A6FF",
                    fontWeight: 600,
                    fontSize: "0.78rem",
                    mb: 1.5,
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                  }}
                >
                  {proj.subtitle}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#8B949E",
                    fontSize: "0.88rem",
                    lineHeight: 1.65,
                    mb: 2,
                    fontFamily: "var(--font-jakarta), sans-serif",
                  }}
                >
                  {proj.description}
                </Typography>

                <Box
                  component="ul"
                  sx={{
                    pl: 2.5,
                    mb: 2,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.6,
                  }}
                >
                  {proj.highlights.map((hl, idx) => (
                    <Typography
                      key={idx}
                      component="li"
                      variant="body2"
                      sx={{
                        color: "#8B949E",
                        fontSize: "0.8rem",
                        lineHeight: 1.45,
                        fontFamily: "var(--font-jakarta), sans-serif",
                      }}
                    >
                      {hl}
                    </Typography>
                  ))}
                </Box>
              </Box>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, pt: 1 }}>
                {proj.technologies.map((tech, idx) => (
                  <Chip
                    key={idx}
                    label={tech}
                    size="small"
                    sx={{
                      bgcolor: "rgba(240, 243, 246, 0.04)",
                      color: "#F0F3F6",
                      fontSize: "0.68rem",
                      border: "1px solid rgba(240, 243, 246, 0.08)",
                    }}
                  />
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
