import * as React from "react";
import {
  Card,
  Stack,
  Typography,
  Box,
  Grid,
  ButtonBase,
  Chip,
  Fade,
  Slide,
  Avatar,
  alpha,
  useTheme,
  useMediaQuery,
  Collapse
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import SubjectIcon from "@mui/icons-material/Subject";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PropTypes from "prop-types";
import BasicEducation from "./BasicEducation";
import TertiaryEducation from "./TertiaryEducation";
import ProfessionalsSkills from "./ProfessionalsSkills";
import CertificateAndTraining from "./CertificateAndTraining";
import Attachments from "./Attachments";
import LearnerProgrammes from "./LearnerProgrammes";
import { gradientPrimary } from "../theme";

function ContentPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && (
        <Fade in timeout={500}>
          <Box sx={{ minHeight: 400 }}>{children}</Box>
        </Fade>
      )}
    </div>
  );
}

ContentPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

const navigationItems = [
  {
    id: 0,
    label: "Basic Education",
    icon: AutoStoriesIcon,
    description: "High school and matric information",
    required: true,
    color: "#4caf50",
    component: BasicEducation
  },
  {
    id: 1,
    label: "Tertiary Education",
    icon: SchoolIcon,
    description: "University and college qualifications",
    required: false,
    color: "#2196f3",
    component: TertiaryEducation
  },
  {
    id: 2,
    label: "Professional Skills",
    icon: SettingsSuggestIcon,
    description: "Technical and soft skills",
    required: false,
    color: "#ff9800",
    component: ProfessionalsSkills
  },
  {
    id: 3,
    label: "Certifications",
    icon: CardMembershipIcon,
    description: "Certificates and training courses",
    required: false,
    color: "#9c27b0",
    component: CertificateAndTraining
  },
  {
    id: 4,
    label: "Documents",
    icon: AttachFileIcon,
    description: "Upload important documents",
    required: true,
    color: "#f44336",
    component: Attachments
  },
  {
    id: 5,
    label: "Learner Programmes",
    icon: SubjectIcon,
    description: "Available learning opportunities",
    required: true,
    color: "#607d8b",
    component: LearnerProgrammes
  }
];

// Mobile Accordion Item Component
const MobileAccordionItem = ({ item, isExpanded, onToggle }) => {
  const IconComponent = item.icon;
  const ContentComponent = item.component;

  return (
    <Card sx={{ mb: 2, borderRadius: 3, overflow: "hidden" }}>
      <ButtonBase
        onClick={onToggle}
        sx={{
          width: "100%",
          p: 3,
          background: isExpanded
            ? `linear-gradient(135deg, ${alpha(item.color, 0.15)} 0%, ${alpha(
                item.color,
                0.05
              )} 100%)`
            : "transparent",
          "&:hover": {
            background: `linear-gradient(135deg, ${alpha(
              item.color,
              0.08
            )} 0%, ${alpha(item.color, 0.02)} 100%)`
          }
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ width: "100%", textAlign: "left" }}
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,
              background: isExpanded
                ? `linear-gradient(135deg, ${item.color} 0%, ${alpha(
                    item.color,
                    0.8
                  )} 100%)`
                : alpha(item.color, 0.1),
              color: isExpanded ? "white" : item.color,
              transition: "all 0.3s ease"
            }}
          >
            <IconComponent sx={{ fontSize: 24 }} />
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ mb: 0.5 }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color={isExpanded ? item.color : "text.primary"}
              >
                {item.label}
              </Typography>
              {item.required && (
                <Chip
                  label="Required"
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    background: alpha("#f44336", 0.1),
                    color: "#f44336",
                    border: `1px solid ${alpha("#f44336", 0.3)}`
                  }}
                />
              )}
            </Stack>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", lineHeight: 1.3 }}
            >
              {item.description}
            </Typography>
          </Box>

          <ChevronRightIcon
            sx={{
              color: isExpanded ? item.color : "text.disabled",
              transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
              transition: "all 0.3s ease"
            }}
          />
        </Stack>
      </ButtonBase>

      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
        <Box
          sx={{
            p: 0, // Remove padding for full width
            borderTop: `1px solid ${alpha(item.color, 0.1)}`,
            background: alpha(item.color, 0.02),
            "& .MuiGrid-container": {
              "& .MuiGrid-item": {
                width: "100% !important",
                maxWidth: "100% !important",
                flexBasis: "100% !important"
              }
            },
            // Remove any padding from child components
            "& > *": {
              "& .MuiBox-root": {
                padding: "16px !important"
              }
            }
          }}
        >
          <ContentComponent />
        </Box>
      </Collapse>
    </Card>
  );
};

export default function AboutUserInfo() {
  const [activeSection, setActiveSection] = React.useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
  };

  // Mobile Accordion Layout
  if (isMobile) {
    return (
      <Box>
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{
            mb: 3,
            background: gradientPrimary,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center"
          }}
        >
          Profile Sections
        </Typography>

        <Stack spacing={0}>
          {navigationItems.map((item) => (
            <MobileAccordionItem
              key={item.id}
              item={item}
              isExpanded={activeSection === item.id}
              onToggle={() => handleSectionChange(item.id)}
            />
          ))}
        </Stack>

        {/* Progress Indicator for Mobile */}
        <Card
          sx={{
            mt: 3,
            p: 3,
            borderRadius: 3,
            background: alpha(theme.palette.primary.main, 0.05)
          }}
        >
          <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
            Profile Progress
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Complete all required sections to unlock more opportunities
          </Typography>
        </Card>
      </Box>
    );
  }

  // Desktop Layout (unchanged)
  return (
    <Card
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0,0,0,0.08)"
      }}
    >
      <Grid container sx={{ minHeight: 600 }}>
        {/* Navigation Sidebar */}
        <Grid item xs={12} md={4} lg={4}>
          <Box
            sx={{
              background: `linear-gradient(135deg, ${alpha(
                theme.palette.primary.main,
                0.02
              )} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
              height: "100%",
              p: 3,
              borderRight: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              overflowY: "auto",
              overflowX: "hidden"
            }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{
                mb: 3,
                background: gradientPrimary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Profile Sections
            </Typography>

            <Stack spacing={1.5}>
              {navigationItems.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <Slide
                    key={item.id}
                    in
                    direction="right"
                    timeout={300 + index * 100}
                  >
                    <ButtonBase
                      onClick={() => handleSectionChange(item.id)}
                      sx={{
                        width: "100%",
                        borderRadius: 3,
                        p: 2,
                        transition: "all 0.3s ease",
                        background: isActive
                          ? `linear-gradient(135deg, ${alpha(
                              item.color,
                              0.15
                            )} 0%, ${alpha(item.color, 0.05)} 100%)`
                          : "transparent",
                        border: `2px solid ${
                          isActive ? alpha(item.color, 0.3) : "transparent"
                        }`,
                        "&:hover": {
                          background: `linear-gradient(135deg, ${alpha(
                            item.color,
                            0.08
                          )} 0%, ${alpha(item.color, 0.02)} 100%)`,
                          transform: "translateX(4px)"
                        }
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        sx={{ width: "100%", textAlign: "left" }}
                      >
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            flexShrink: 0,
                            background: isActive
                              ? `linear-gradient(135deg, ${
                                  item.color
                                } 0%, ${alpha(item.color, 0.8)} 100%)`
                              : alpha(item.color, 0.1),
                            color: isActive ? "white" : item.color,
                            transition: "all 0.3s ease"
                          }}
                        >
                          <IconComponent sx={{ fontSize: 24 }} />
                        </Avatar>

                        <Box sx={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{ mb: 0.5, flexWrap: "wrap" }}
                          >
                            <Typography
                              variant="subtitle1"
                              fontWeight={600}
                              color={isActive ? item.color : "text.primary"}
                              sx={{
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "100%"
                              }}
                            >
                              {item.label}
                            </Typography>
                            {item.required && (
                              <Chip
                                label="Required"
                                size="small"
                                sx={{
                                  height: 20,
                                  fontSize: "0.7rem",
                                  fontWeight: 600,
                                  background: alpha("#f44336", 0.1),
                                  color: "#f44336",
                                  border: `1px solid ${alpha("#f44336", 0.3)}`,
                                  flexShrink: 0
                                }}
                              />
                            )}
                          </Stack>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: "block",
                              lineHeight: 1.3,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap"
                            }}
                          >
                            {item.description}
                          </Typography>
                        </Box>

                        <ChevronRightIcon
                          sx={{
                            color: isActive ? item.color : "text.disabled",
                            transform: isActive
                              ? "rotate(90deg)"
                              : "rotate(0deg)",
                            transition: "all 0.3s ease",
                            flexShrink: 0
                          }}
                        />
                      </Stack>
                    </ButtonBase>
                  </Slide>
                );
              })}
            </Stack>

            {/* Progress Indicator */}
            <Box
              sx={{
                mt: 4,
                p: 3,
                borderRadius: 3,
                background: alpha(theme.palette.primary.main, 0.05)
              }}
            >
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                Profile Progress
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Complete all required sections to unlock more opportunities
              </Typography>
            </Box>
          </Box>
        </Grid>

        {/* Content Area */}
        <Grid item xs={12} md={8} lg={8}>
          <Box sx={{ p: 4, height: "100%", overflowY: "auto" }}>
            <ContentPanel value={activeSection} index={0}>
              <BasicEducation />
            </ContentPanel>
            <ContentPanel value={activeSection} index={1}>
              <TertiaryEducation />
            </ContentPanel>
            <ContentPanel value={activeSection} index={2}>
              <ProfessionalsSkills />
            </ContentPanel>
            <ContentPanel value={activeSection} index={3}>
              <CertificateAndTraining />
            </ContentPanel>
            <ContentPanel value={activeSection} index={4}>
              <Attachments />
            </ContentPanel>
            <ContentPanel value={activeSection} index={5}>
              <LearnerProgrammes />
            </ContentPanel>
          </Box>
        </Grid>
      </Grid>
    </Card>
  );
}
