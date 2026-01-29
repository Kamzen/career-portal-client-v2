import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Stack,
  Avatar,
  Box,
  Grid,
  Chip,
  IconButton,
  Divider,
  useMediaQuery,
  useTheme
} from "@mui/material";
import {
  School as SchoolIcon,
  AccessTime as DurationIcon,
  TrendingUp as TrendingUpIcon,
  EmojiEvents as TrophyIcon,
  People as PeopleIcon,
  Check as CheckIcon,
  Close as CloseIcon
} from "@mui/icons-material";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";

const ProgrammeDetailsModal = ({
  open,
  onClose,
  programme,
  isSelected,
  onToggleSelect
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (!programme) return null;

  const enrollmentCount = Math.floor(Math.random() * 500) + 100;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 4,
          background: `linear-gradient(135deg, ${alpha(
            "#fff",
            0.95
          )} 0%, ${alpha("#f8f9fa", 0.95)} 100%)`,
          backdropFilter: "blur(20px)"
        }
      }}
    >
      <DialogTitle
        sx={{
          p: 4,
          pb: 2,
          background: gradientPrimary,
          color: "white",
          position: "relative"
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: "white",
            "&:hover": {
              background: alpha("#fff", 0.1)
            }
          }}
        >
          <CloseIcon />
        </IconButton>

        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              background: alpha("#fff", 0.2),
              color: "white"
            }}
          >
            <SchoolIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Box>
            <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
              {programme.title}
            </Typography>
            <Stack direction="row" spacing={1}>
              <Chip
                icon={<TrendingUpIcon />}
                label="Popular Programme"
                size="small"
                sx={{
                  background: alpha("#fff", 0.2),
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.3)"
                }}
              />
              {isSelected && (
                <Chip
                  icon={<CheckIcon />}
                  label="Selected"
                  size="small"
                  sx={{
                    background: alpha("#fff", 0.3),
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.3)"
                  }}
                />
              )}
            </Stack>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={3}>
          {/* Programme Description */}
          <Box>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Programme Description
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.7 }}
            >
              {programme.description}
            </Typography>
          </Box>

          <Divider />

          {/* Programme Details */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                  Programme Information
                </Typography>
                <Stack spacing={2}>
                  {programme.duration && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          background: alpha("#2196f3", 0.1)
                        }}
                      >
                        <DurationIcon sx={{ fontSize: 16, color: "#2196f3" }} />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Duration
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {programme.duration}
                        </Typography>
                      </Box>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: alpha("#4caf50", 0.1)
                      }}
                    >
                      <PeopleIcon sx={{ fontSize: 16, color: "#4caf50" }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Enrollment
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {enrollmentCount}+ students
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: alpha("#ff9800", 0.1)
                      }}
                    >
                      <TrophyIcon sx={{ fontSize: 16, color: "#ff9800" }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Rating
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        4.8/5.0
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: alpha("#9c27b0", 0.1)
                      }}
                    >
                      <SchoolIcon sx={{ fontSize: 16, color: "#9c27b0" }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Category
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {programme.category || "Professional Development"}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                  Benefits & Outcomes
                </Typography>
                <Stack spacing={1}>
                  {[
                    "Industry-recognized certification",
                    "Hands-on practical experience",
                    "Career guidance and mentorship",
                    "Networking opportunities",
                    "Job placement assistance",
                    "Skills development workshops",
                    "Access to industry experts"
                  ].map((benefit, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1
                      }}
                    >
                      <CheckIcon sx={{ fontSize: 16, color: "success.main" }} />
                      <Typography variant="body2">{benefit}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>
          </Grid>

          {/* Additional Information */}
          <Box>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
              Programme Requirements
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.6 }}
            >
              This programme is designed for individuals seeking to advance
              their career in their chosen field. Basic computer literacy and
              communication skills are recommended. Prior experience in the
              field is beneficial but not required as comprehensive training
              will be provided.
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
              Career Opportunities
            </Typography>
            <Grid container spacing={1}>
              {[
                "Project Manager",
                "Business Analyst",
                "Team Leader",
                "Specialist Consultant",
                "Senior Associate",
                "Department Head"
              ].map((career, index) => (
                <Grid item key={index}>
                  <Chip
                    label={career}
                    size="small"
                    variant="outlined"
                    color="primary"
                    sx={{ m: 0.5 }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 4, pt: 0 }}>
        <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{ borderRadius: 2, flex: 1 }}
          >
            Close
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              onToggleSelect(programme);
              onClose();
            }}
            sx={{
              borderRadius: 2,
              flex: 2,
              background: gradientPrimary,
              "&:hover": {
                background: gradientPrimary,
                filter: "brightness(1.05)"
              }
            }}
          >
            {isSelected ? "Remove from Selection" : "Add to Selection"}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};

export default ProgrammeDetailsModal;
