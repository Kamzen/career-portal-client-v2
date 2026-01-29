import {
  LinearProgress,
  Stack,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Chip,
  Button,
  Fade,
  Pagination,
  Avatar,
  Divider,
  IconButton,
  Rating
} from "@mui/material";
import {
  Psychology as SkillIcon,
  Add as AddIcon,
  Star as StarIcon,
  Delete as DeleteIcon,
  TrendingUp as TrendingIcon
} from "@mui/icons-material";
import React from "react";
import ProfessionalsSkillsModal from "./modals/ProfessionalSkillsModal";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import { DeleteSkillModal } from "./modals/DeleteSkillModal";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const ProfessionalsSkills = () => {
  const [page, setPage] = React.useState(1);
  const itemsPerPage = 8;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const { data, isLoading } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  if (isLoading) {
    return (
      <Box sx={{ p: 3, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
        <LinearProgress sx={{ width: "100%", borderRadius: 1 }} />
        <Typography variant="body2" color="text.secondary">Loading your skills...</Typography>
      </Box>
    );
  }

  const skillsData = data?.skills || [];
  const totalPages = Math.ceil(skillsData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = skillsData.slice(startIndex, startIndex + itemsPerPage);

  const getSkillLevelValue = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner': return 1;
      case 'intermediate': return 3;
      case 'advanced': return 4;
      case 'expert': return 5;
      default: return 2;
    }
  };

  const getSkillLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner': return '#ff9800';
      case 'intermediate': return '#2196f3';
      case 'advanced': return '#4caf50';
      case 'expert': return '#9c27b0';
      default: return '#607d8b';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header Section */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Professional Skills
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Showcase your technical and professional competencies
          </Typography>
        </Box>
        <ProfessionalsSkillsModal userId={data?.id} />
      </Stack>

      {/* Skills Cards Grid */}
      {skillsData.length === 0 ? (
        <Card sx={{ 
          p: 6, 
          textAlign: "center", 
          borderRadius: 3,
          border: `2px dashed ${alpha("#ff9800", 0.3)}`,
          background: alpha("#ff9800", 0.02)
        }}>
          <Avatar sx={{ 
            width: 80, 
            height: 80, 
            mx: "auto", 
            mb: 2,
            background: alpha("#ff9800", 0.1),
            color: "#ff9800"
          }}>
            <SkillIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
            No Skills Added
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Add your professional skills to highlight your expertise
          </Typography>
          <ProfessionalsSkillsModal userId={data?.id}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 2,
                background: gradientPrimary,
                "&:hover": {
                  background: gradientPrimary,
                  filter: "brightness(1.05)"
                }
              }}
            >
              Add Skill
            </Button>
          </ProfessionalsSkillsModal>
        </Card>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedData.map((skill, index) => (
              <Grid item xs={12} md={12} xl={6} key={skill.id}>
                <Fade in timeout={500 + index * 100}>
                  <Card sx={{ 
                    borderRadius: 3,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: `0 12px 40px ${alpha("#000", 0.15)}`
                    },
                    animation: `${slideIn} 0.6s ease-out ${index * 0.1}s both`,
                    position: 'relative'
                  }}>
                    <CardContent sx={{ p: 3, textAlign: "center" }}>
                      {/* Delete Button */}
                      <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                        <DeleteSkillModal id={skill.id}>
                          <IconButton size="small" sx={{ color: "#f44336" }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </DeleteSkillModal>
                      </Box>

                      {/* Skill Icon */}
                      <Avatar sx={{ 
                        width: 60, 
                        height: 60,
                        mx: "auto",
                        mb: 2,
                        background: alpha(getSkillLevelColor(skill.skillLevel), 0.1),
                        color: getSkillLevelColor(skill.skillLevel)
                      }}>
                        <SkillIcon sx={{ fontSize: 32 }} />
                      </Avatar>

                      {/* Skill Name */}
                      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                        {skill.skill || "Skill"}
                      </Typography>

                      {/* Skill Level Chip */}
                      <Chip
                        icon={<TrendingIcon />}
                        label={skill.skillLevel || "Level"}
                        sx={{
                          background: alpha(getSkillLevelColor(skill.skillLevel), 0.1),
                          color: getSkillLevelColor(skill.skillLevel),
                          border: `1px solid ${alpha(getSkillLevelColor(skill.skillLevel), 0.3)}`,
                          fontWeight: 600,
                          mb: 2
                        }}
                      />

                      <Divider sx={{ my: 2 }} />

                      {/* Rating */}
                      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Proficiency Level
                        </Typography>
                        <Rating
                          value={getSkillLevelValue(skill.skillLevel)}
                          readOnly
                          size="small"
                          icon={<StarIcon sx={{ color: getSkillLevelColor(skill.skillLevel) }} />}
                          emptyIcon={<StarIcon sx={{ color: alpha("#ddd", 0.5) }} />}
                        />
                      </Box>

                      {/* Progress Bar */}
                      <Box sx={{ mt: 2 }}>
                        <Box
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            background: alpha("#ddd", 0.3),
                            position: 'relative',
                            overflow: 'hidden'
                          }}
                        >
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              height: '100%',
                              width: `${(getSkillLevelValue(skill.skillLevel) / 5) * 100}%`,
                              background: `linear-gradient(45deg, ${getSkillLevelColor(skill.skillLevel)}, ${alpha(getSkillLevelColor(skill.skillLevel), 0.7)})`,
                              borderRadius: 4,
                              transition: 'width 1s ease-in-out'
                            }}
                          />
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                          {getSkillLevelValue(skill.skillLevel)}/5 Proficiency
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handleChangePage}
                color="primary"
                size="large"
                sx={{
                  "& .MuiPaginationItem-root": {
                    fontWeight: 600
                  }
                }}
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default ProfessionalsSkills;
