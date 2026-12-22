"use client";

import React from "react";
import { Typography, Box, Chip } from "@mui/material";
import { portfolioData } from "@/data/portfolioData";

export const ExperienceCard: React.FC = () => {
  const expList = portfolioData.experience;

  return (
    <Box>
      {/* Section Header */}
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
          Career history
        </Typography>
        <Typography
          id="experience-heading"
          variant="h2"
          sx={{
            fontFamily: "var(--font-geist), sans-serif",
            fontSize: { xs: "1.5rem", sm: "1.875rem", md: "2rem" },
            fontWeight: 500,
            color: "#F2F4F7",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          Professional experience
        </Typography>
      </Box>

      {/* Always-Visible Vertical Timeline */}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {expList.map((roleItem, roleIdx) => (
          <Box
            key={roleItem.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "minmax(0, 304px) minmax(0, 1fr)",
              },
              alignItems: "stretch",
              borderBottom:
                roleIdx < expList.length - 1 ? "1px solid #22262C" : "none",
            }}
          >
            {/* Role Metadata Rail */}
            <Box
              sx={{
                px: { xs: 2, sm: 3 },
                py: { xs: 3, md: 4 },
                bgcolor: roleItem.isCurrent ? "#101215" : "#0E1013",
                borderRight: { md: "1px solid #22262C" },
                borderBottom: { xs: "1px solid #22262C", md: "none" },
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <Typography
                  className="tabular-nums"
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: roleItem.isCurrent ? "#34B27B" : "#8E95A0",
                  }}
                >
                  {roleItem.period}
                </Typography>
                {roleItem.concurrent && (
                  <Box
                    component="span"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                    }}
                  >
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{ width: 6, height: 6, bgcolor: "#4C8DFF" }}
                    />
                    <span>Concurrent</span>
                  </Box>
                )}
              </Box>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: "var(--font-geist), sans-serif",
                  fontSize: "1.125rem",
                  fontWeight: 500,
                  color: "#F2F4F7",
                  lineHeight: 1.3,
                }}
              >
                {roleItem.role}
              </Typography>

              {roleItem.payrollTitle && (
                <Typography
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    color: "#8E95A0",
                  }}
                >
                  Official payroll title: {roleItem.payrollTitle}
                </Typography>
              )}

              <Typography
                sx={{
                  color: "#4C8DFF",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  lineHeight: 1.45,
                }}
              >
                {roleItem.company}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: "#8E95A0",
                }}
              >
                {roleItem.location} · {roleItem.type}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, pt: 2 }}>
                {roleItem.technologies.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    sx={{
                      bgcolor: "#0A0B0D",
                      color: "#C8CDD5",
                      border: "1px solid #22262C",
                      borderRadius: 0,
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* Role Accomplishments */}
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                px: { xs: 2, sm: 3, md: 4 },
                py: { xs: 3, md: 4 },
                m: 0,
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
                bgcolor: "#0A0B0D",
              }}
            >
              {roleItem.description.map((bullet) => (
                <Box
                  key={bullet.label}
                  component="li"
                  sx={{
                    pl: 2,
                    borderLeft: roleItem.isCurrent
                      ? "2px solid #4C8DFF"
                      : "2px solid #343A44",
                    maxWidth: "70ch",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#F2F4F7",
                      fontWeight: 500,
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.8125rem",
                      mb: 0.5,
                    }}
                  >
                    {bullet.label}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#C8CDD5",
                      fontSize: "0.9375rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {bullet.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
