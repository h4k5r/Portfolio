"use client";

import React from "react";
import { Box } from "@mui/material";
import { HeroCard } from "@/components/BentoCards/HeroCard";
import { HeroClusterPanel } from "@/components/HeroCluster3D/HeroClusterPanel";
import { StatsCard } from "@/components/BentoCards/StatsCard";
import { PlatformTopology } from "@/components/PlatformTopology/PlatformTopology";
import { ExperienceCard } from "@/components/BentoCards/ExperienceCard";
import { ProjectsCard } from "@/components/BentoCards/ProjectsCard";
import { SkillsCard } from "@/components/BentoCards/SkillsCard";
import { CertificationsCard } from "@/components/BentoCards/CertificationsCard";
import { EducationCard } from "@/components/BentoCards/EducationCard";
import { ContactCard } from "@/components/BentoCards/ContactCard";

const FRAME_SX = {
  width: "100%",
  maxWidth: "1200px",
  mx: "auto",
  borderLeft: { lg: "1px solid #22262C" },
  borderRight: { lg: "1px solid #22262C" },
};

const BAND_SX = {
  width: "100%",
  borderBottom: "1px solid #22262C",
};

export const BentoGrid: React.FC = () => {
  return (
    <Box id="top" sx={{ width: "100%" }}>
      {/* Band 1: Split Hero (Text + 3D 5-Cluster Preview) + Horizontal Snapshot Strip */}
      <Box component="section" aria-label="Introduction" sx={BAND_SX}>
        <Box sx={FRAME_SX}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, 7fr) minmax(0, 5fr)",
              },
              alignItems: "stretch",
            }}
          >
            <HeroCard />
            <HeroClusterPanel />
          </Box>
          <StatsCard />
        </Box>
      </Box>

      {/* Band 2: Infrastructure Stack */}
      <Box
        component="section"
        id="architecture"
        aria-labelledby="architecture-heading"
        sx={BAND_SX}
      >
        <Box sx={FRAME_SX}>
          <PlatformTopology />
        </Box>
      </Box>

      {/* Band 3: Professional Experience */}
      <Box
        component="section"
        id="experience"
        aria-labelledby="experience-heading"
        sx={BAND_SX}
      >
        <Box sx={FRAME_SX}>
          <ExperienceCard />
        </Box>
      </Box>

      {/* Band 4: Platform Infrastructure & Modernized Workloads */}
      <Box
        component="section"
        id="systems"
        aria-labelledby="systems-heading"
        sx={BAND_SX}
      >
        <Box sx={FRAME_SX}>
          <ProjectsCard />
        </Box>
      </Box>

      {/* Band 5: Technical Capabilities Matrix */}
      <Box
        component="section"
        id="capabilities"
        aria-labelledby="capabilities-heading"
        sx={BAND_SX}
      >
        <Box sx={FRAME_SX}>
          <SkillsCard />
        </Box>
      </Box>

      {/* Band 6: CNCF Certifications + Education */}
      <Box sx={BAND_SX}>
        <Box
          sx={{
            ...FRAME_SX,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 7fr) minmax(0, 5fr)",
            },
            alignItems: "stretch",
          }}
        >
          <CertificationsCard />
          <EducationCard />
        </Box>
      </Box>

      {/* Band 7: Closing Contact Band */}
      <Box
        component="section"
        id="contact"
        aria-labelledby="contact-heading"
        sx={{ width: "100%" }}
      >
        <Box sx={FRAME_SX}>
          <ContactCard />
        </Box>
      </Box>
    </Box>
  );
};
