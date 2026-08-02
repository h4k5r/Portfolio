"use client";

import React from "react";
import { Box } from "@mui/material";
import { HeroCard } from "@/components/BentoCards/HeroCard";
import { StatsCard } from "@/components/BentoCards/StatsCard";
import { SkillsCard } from "@/components/BentoCards/SkillsCard";
import { ExperienceCard } from "@/components/BentoCards/ExperienceCard";
import { ProjectsCard } from "@/components/BentoCards/ProjectsCard";
import { EducationCard } from "@/components/BentoCards/EducationCard";
import { ContactCard } from "@/components/BentoCards/ContactCard";

export const BentoGrid: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        px: { xs: 1.25, sm: 3 },
        pb: 8,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: 2, sm: 2.5 },
          width: "100%",
          alignItems: "stretch",
        }}
      >
        {/* Row 1: HeroCard (66.6%) + StatsCard (33.3%) */}
        <Box
          sx={{
            width: { xs: "100%", md: "calc(66.666% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(66.666% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <HeroCard />
        </Box>
        <Box
          sx={{
            width: { xs: "100%", md: "calc(33.333% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(33.333% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <StatsCard />
        </Box>

        {/* Row 2: ExperienceCard (58.3%) + SkillsCard (41.6%) — Immediately after Hero per Recruiter Blueprint! */}
        <Box
          sx={{
            width: { xs: "100%", md: "calc(58.333% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(58.333% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <ExperienceCard />
        </Box>
        <Box
          sx={{
            width: { xs: "100%", md: "calc(41.666% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(41.666% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <SkillsCard />
        </Box>

        {/* Row 3: ProjectsCard (100% FULL WIDTH — Dynamic Flex Space Allocation) */}
        <Box
          sx={{
            width: "100%",
            flex: "1 1 100%",
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <ProjectsCard />
        </Box>

        {/* Row 4: EducationCard (41.6%) + ContactCard (58.3%) — Professional Closing Footer Row */}
        <Box
          sx={{
            width: { xs: "100%", md: "calc(41.666% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(41.666% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <EducationCard />
        </Box>
        <Box
          sx={{
            width: { xs: "100%", md: "calc(58.333% - 10px)" },
            flex: { xs: "1 1 100%", md: "1 1 calc(58.333% - 10px)" },
            minWidth: 0,
            maxWidth: "100%",
          }}
        >
          <ContactCard />
        </Box>
      </Box>
    </Box>
  );
};
