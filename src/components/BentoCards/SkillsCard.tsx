"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Tabs,
  Tab,
  Chip,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import { portfolioData } from "@/data/portfolioData";

export const SkillsCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const categories = portfolioData.skills;

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Card
      id="skills"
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
        <span>// [02. HARDWARE &amp; INFRASTRUCTURE MATRIX]</span>
        <span style={{ color: "#D29922" }}>SYS.CAPABILITIES</span>
      </Box>

      <CardContent
        sx={{
          p: { xs: 2, md: 2.5 },
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CodeIcon sx={{ color: "#D29922" }} fontSize="small" />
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
                Technical Specializations
              </Typography>
            </Box>
          </Box>

          <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2.5 }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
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
                  px: { xs: 1.25, sm: 1.5 },
                  fontSize: { xs: "0.74rem", sm: "0.78rem" },
                  fontWeight: 600,
                  color: "#8B949E",
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  "&.Mui-selected": {
                    color: "#D29922",
                  },
                },
              }}
            >
              {categories.map((cat, idx) => (
                <Tab key={idx} label={cat.category} />
              ))}
            </Tabs>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: 1, sm: 1.2 },
              minHeight: "120px",
              alignContent: "flex-start",
            }}
          >
            {categories[activeTab].skills.map((skill, idx) => (
              <Chip
                key={idx}
                label={skill}
                sx={{
                  px: 0.5,
                  py: { xs: 1.75, sm: 2 },
                  fontSize: { xs: "0.78rem", sm: "0.85rem" },
                  fontWeight: 600,
                  borderColor: "rgba(240, 243, 246, 0.12)",
                  backgroundColor: "rgba(13, 17, 23, 0.65)",
                  color: "#F0F3F6",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: "rgba(210, 153, 34, 0.5)",
                    backgroundColor: "rgba(210, 153, 34, 0.12)",
                    color: "#F0F3F6",
                  },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Clear Core Production Competencies — Human readable, no confusing AI techno-babble */}
        <Box
          sx={{
            mt: 4,
            pt: 2.5,
            borderTop: "1px solid rgba(240, 243, 246, 0.08)",
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.74rem",
              fontWeight: 700,
              color: "#8B949E",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              fontFamily: "var(--font-jetbrains-mono), monospace",
            }}
          >
            Core Production Stack
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              gap: 1.25,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#F0F3F6", fontSize: "0.78rem", fontWeight: 600 }}>
              <span style={{ color: "#D29922", fontWeight: 800 }}>✓</span>
              <span>Baremetal K8s &amp; Longhorn</span>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#F0F3F6", fontSize: "0.78rem", fontWeight: 600 }}>
              <span style={{ color: "#3FB950", fontWeight: 800 }}>✓</span>
              <span>GitOps (ArgoCD &amp; CI/CD)</span>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#F0F3F6", fontSize: "0.78rem", fontWeight: 600 }}>
              <span style={{ color: "#58A6FF", fontWeight: 800 }}>✓</span>
              <span>Next.js 16 (TypeScript / React)</span>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#F0F3F6", fontSize: "0.78rem", fontWeight: 600 }}>
              <span style={{ color: "#D29922", fontWeight: 800 }}>✓</span>
              <span>OpenTelemetry &amp; LGTM Stack</span>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
