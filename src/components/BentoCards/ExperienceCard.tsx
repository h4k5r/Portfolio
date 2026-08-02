"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Tabs,
  Tab,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import { portfolioData } from "@/data/portfolioData";

export const ExperienceCard: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const expList = portfolioData.experience;
  const currentExp = expList[selectedIdx];

  return (
    <Card
      id="experience"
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
        <span>// [03. CAREER RUNTIME LOG]</span>
        <span style={{ color: "#3FB950" }}>PRODUCTION DEPLOYED</span>
      </Box>

      <CardContent sx={{ p: { xs: 2, md: 2.5 }, flexGrow: 1 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <WorkIcon sx={{ color: "#D29922" }} fontSize="small" />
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
              Professional Experience
            </Typography>
          </Box>
        </Box>

        {/* Role Selector Tabs with Scroll Arrows */}
        <Box sx={{ borderBottom: 1, borderColor: "rgba(240, 243, 246, 0.08)", mb: 2.5 }}>
          <Tabs
            value={selectedIdx}
            onChange={(e, newVal) => setSelectedIdx(newVal)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile={true}
            textColor="primary"
            indicatorColor="primary"
            sx={{
              minHeight: 44,
              "& .MuiTabScrollButton-root": {
                color: "#D29922",
                opacity: 0.95,
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "rgba(210, 153, 34, 0.15)",
                  color: "#F0F3F6",
                },
                "&.Mui-disabled": {
                  opacity: 0.25,
                },
              },
              "& .MuiTab-root": {
                minHeight: 44,
                py: 1,
                px: { xs: 1.5, sm: 2 },
                fontSize: { xs: "0.74rem", sm: "0.78rem" },
                fontWeight: 700,
                color: "#8B949E",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                transition: "all 0.2s ease",
                "&.Mui-selected": {
                  color: "#D29922",
                },
                "&:hover": {
                  color: "#F0F3F6",
                },
              },
            }}
          >
            {expList.map((item, idx) => (
              <Tab
                key={item.id}
                label={`${item.role} @ ${item.company.split(" ")[0]}`}
              />
            ))}
          </Tabs>
        </Box>

        {/* Role Detail View */}
        <Box
          sx={{
            p: { xs: 1.5, sm: 2.2 },
            borderRadius: 2,
            bgcolor: "rgba(13, 17, 23, 0.65)",
            border: "1px solid rgba(240, 243, 246, 0.06)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 1,
              mb: 0.5,
            }}
          >
            <Typography
              variant="h4"
              className="font-display"
              sx={{
                fontSize: { xs: "1.05rem", sm: "1.15rem" },
                fontWeight: 700,
                color: "#F0F3F6",
              }}
            >
              {currentExp.role}
            </Typography>
            <Chip
              label={currentExp.period}
              size="small"
              sx={{
                bgcolor: "rgba(63, 185, 80, 0.1)",
                borderColor: "rgba(63, 185, 80, 0.3)",
                color: "#3FB950",
                fontWeight: 600,
                fontSize: "0.72rem",
              }}
            />
          </Box>

          <Typography
            variant="subtitle2"
            sx={{
              color: "#D29922",
              fontWeight: 600,
              fontSize: "0.88rem",
              mb: 2,
              fontFamily: "var(--font-jetbrains-mono), monospace",
            }}
          >
            {currentExp.company} — {currentExp.location}
          </Typography>

          <Divider sx={{ mb: 2, borderColor: "rgba(240, 243, 246, 0.08)" }} />

          <Box
            component="ul"
            sx={{
              pl: 2.5,
              mb: 2.5,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            {currentExp.description.map((point, idx) => {
              const keywordMap: Record<string, string> = {
                "Designed and deployed a production single-zone baremetal": "Baremetal K8s & Longhorn:",
                "Implemented ArgoCD for GitOps": "GitOps & LGTM Stack:",
                "Led workshops and authored": "K8s Infra Enablement:",
                "Architected an experimental 3-zone": "3-Zone HA Failover:",
                "Refactored a chaotic single-file Node.js": "Layered-Module Architecture:",
                "Designed normalized SQL tables": "SQL DDL & Zod APIs:",
                "Led the frontend rewrite": "Next.js Core Frontend:",
                "Selected for a 2-month external industrial placement": "mishmash.io STFC Placement:",
                "Researched, built, and demonstrated a Proof of Concept": "OTel Trace Collector PoC:",
                "Demonstrated end-to-end telemetry": "End-to-End Telemetry:",
                "Developed a modern Java 17 REST API": "Java 17 REST & SOAP APIs:",
                "Authored comprehensive REST API integration": "REST Assured & CAPI:",
                "Upgraded legacy Visits backend": "Java 8 to 17 Upgrade:",
                "Built a Spring Boot starter": "Spring Boot Alerting MS:",
                "Initiated modern frontend replacement": "Next.js Auth Middleware:",
              };

              let prefix = "";
              for (const [key, val] of Object.entries(keywordMap)) {
                if (point.startsWith(key)) {
                  prefix = val;
                  break;
                }
              }

              return (
                <Typography
                  key={idx}
                  component="li"
                  variant="body2"
                  sx={{
                    color: "#8B949E",
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    fontFamily: "var(--font-jakarta), sans-serif",
                  }}
                >
                  {prefix && (
                    <Box
                      component="span"
                      sx={{
                        color: "#F0F3F6",
                        fontWeight: 700,
                        mr: 1,
                        fontFamily: "var(--font-jetbrains-mono), monospace",
                        fontSize: "0.82rem",
                        background: "rgba(210, 153, 34, 0.12)",
                        px: 0.8,
                        py: 0.25,
                        borderRadius: 1,
                        border: "1px solid rgba(210, 153, 34, 0.28)",
                        display: "inline-block",
                        mb: 0.3,
                      }}
                    >
                      {prefix}
                    </Box>
                  )}{" "}
                  {point}
                </Typography>
              );
            })}
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
            {currentExp.technologies.map((tech, idx) => (
              <Chip
                key={idx}
                label={tech}
                size="small"
                sx={{
                  bgcolor: "rgba(240, 243, 246, 0.04)",
                  color: "#F0F3F6",
                  fontSize: "0.72rem",
                  border: "1px solid rgba(240, 243, 246, 0.08)",
                }}
              />
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
