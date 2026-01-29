import React from "react";
import {
  Box,
  Stack,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Avatar,
  Fade,
  Skeleton
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import {
  School as SchoolIcon,
  AccessTime as DurationIcon,
  TrendingUp as TrendingUpIcon,
  Info as InfoIcon,
  ArrowBack as ArrowBackIcon,
  CalendarToday as CalendarIcon,
  Business as BusinessIcon
} from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import ApiQueries from "../apiQuries";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary, themeLight } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0px); }
`;

const OpenProgrammes = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["openProgrammeWindows"],
    queryFn: () => {
      return ApiQueries.getOpenProgrammeWindows();
    }
  });

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Box sx={{ mb: 4 }}>
          <Skeleton variant="text" width={300} height={60} />
          <Skeleton variant="text" width={500} height={30} />
        </Box>
        <Grid container spacing={3}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Grid item xs={12} md={6} lg={4} key={item}>
              <Skeleton
                variant="rectangular"
                height={280}
                sx={{ borderRadius: 3 }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  const programmes = data?.programmeWindows?.programmeWindows || [];

  return (
    <ThemeProvider theme={themeLight}>
      <Box sx={{ p: 3 }}>
        {/* Back Button */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/student-home")}
          sx={{
            mb: 3,
            color: "text.secondary",
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              background: alpha("#667eea", 0.1),
              color: "primary.main"
            }
          }}
        >
          Back to Home
        </Button>

        {/* Header Section */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
              Open Programmes
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Explore available programmes and interventions for your career
              development
            </Typography>
          </Box>
        </Stack>

        {/* Programme Cards Grid */}
        <Fade in timeout={1000}>
          <Grid container spacing={3}>
            {programmes.map((programme, index) => {
              return (
                <Grid item xs={12} sm={6} md={6} lg={6} key={programme.id}>
                  <Fade in timeout={600 + index * 100}>
                    <Card
                      sx={{
                        height: "100%",
                        minHeight: 320,
                        borderRadius: 4,
                        transition: "all 0.4s ease",
                        position: "relative",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        background: "white",
                        border: `1px solid ${alpha("#ddd", 0.2)}`,
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: `0 20px 40px ${alpha("#000", 0.15)}`,
                          "& .bookmark-btn": {
                            opacity: 1
                          }
                        },
                        animation: `${slideIn} 0.6s ease-out ${
                          index * 0.1
                        }s both`
                      }}
                    >
                      {/* Card Header with Gradient */}
                      <Box
                        sx={{
                          p: 3,
                          pb: 2,
                          background: `linear-gradient(135deg, ${alpha(
                            "#667eea",
                            0.1
                          )} 0%, ${alpha("#764ba2", 0.1)} 100%)`,
                          position: "relative"
                        }}
                      >
                        {/* Programme Icon and Title */}
                        <Stack
                          direction="row"
                          alignItems="flex-start"
                          spacing={2}
                        >
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              background: gradientPrimary,
                              color: "white",
                              animation: `${float} 4s ease-in-out infinite ${
                                index * 0.5
                              }s`
                            }}
                          >
                            <SchoolIcon sx={{ fontSize: 28 }} />
                          </Avatar>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{
                                mb: 1,
                                lineHeight: 1.3,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                pr: 4
                              }}
                            >
                              {programme.programmeWindowName}
                            </Typography>
                            <Chip
                              icon={<TrendingUpIcon />}
                              label={programme.programme?.title || "Programme"}
                              size="small"
                              color="primary"
                              variant="outlined"
                              sx={{
                                height: 22,
                                fontSize: "0.7rem",
                                fontWeight: 600
                              }}
                            />
                          </Box>
                        </Stack>
                      </Box>

                      {/* Card Content */}
                      <CardContent
                        sx={{
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                          p: 3,
                          pt: 2
                        }}
                      >
                        {/* Description */}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            lineHeight: 1.6,
                            mb: 3,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            flex: 1
                          }}
                          dangerouslySetInnerHTML={{
                            __html:
                              programme.description ||
                              programme.programme?.description ||
                              "No description available"
                          }}
                        ></Typography>

                        {/* Programme Stats */}
                        <Stack spacing={2} sx={{ mb: 3 }}>
                          {programme.programme?.duration && (
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                p: 2,
                                borderRadius: 2,
                                background: alpha("#f5f5f5", 0.5),
                                border: `1px solid ${alpha("#ddd", 0.2)}`
                              }}
                            >
                              <DurationIcon
                                sx={{ fontSize: 18, color: "primary.main" }}
                              />
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", lineHeight: 1.2 }}
                                >
                                  Duration
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  sx={{ lineHeight: 1.2 }}
                                >
                                  {programme.programme?.duration}
                                </Typography>
                              </Box>
                            </Box>
                          )}

                          {/* Application Period */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              p: 2,
                              borderRadius: 2,
                              background: alpha("#4caf50", 0.05),
                              border: `1px solid ${alpha("#4caf50", 0.2)}`
                            }}
                          >
                            <CalendarIcon
                              sx={{ fontSize: 18, color: "success.main" }}
                            />
                            <Box sx={{ flex: 1 }}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block", lineHeight: 1.2 }}
                              >
                                Application Period
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{ lineHeight: 1.2 }}
                              >
                                {new Date(
                                  programme.openDate
                                ).toLocaleDateString()}{" "}
                                -{" "}
                                {new Date(
                                  programme.closeDate
                                ).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Employer Info */}
                          {programme.user?.employerInformation?.companyName && (
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                p: 2,
                                borderRadius: 2,
                                background: alpha("#2196f3", 0.05),
                                border: `1px solid ${alpha("#2196f3", 0.2)}`
                              }}
                            >
                              <BusinessIcon
                                sx={{ fontSize: 18, color: "info.main" }}
                              />
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", lineHeight: 1.2 }}
                                >
                                  Employer
                                </Typography>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  sx={{ lineHeight: 1.2 }}
                                >
                                  {
                                    programme.user.employerInformation
                                      .companyName
                                  }
                                </Typography>
                              </Box>
                            </Box>
                          )}
                        </Stack>

                        {/* Action Button */}
                        <Button
                          variant="contained"
                          fullWidth
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/programme-application/${programme.id}`);
                          }}
                          startIcon={<InfoIcon />}
                          sx={{
                            borderRadius: 2,
                            py: 1.5,
                            background: gradientPrimary,
                            fontWeight: 600,
                            textTransform: "none",
                            "&:hover": {
                              background: gradientPrimary,
                              filter: "brightness(1.05)",
                              transform: "translateY(-2px)",
                              boxShadow: `0 8px 20px ${alpha("#667eea", 0.3)}`
                            }
                          }}
                        >
                          Apply
                        </Button>
                      </CardContent>

                      {/* Bottom Accent Line */}
                      <Box
                        sx={{
                          height: 4,
                          background: gradientPrimary,
                          opacity: 0.3
                        }}
                      />
                    </Card>
                  </Fade>
                </Grid>
              );
            })}
          </Grid>
        </Fade>
      </Box>
    </ThemeProvider>
  );
};

export default OpenProgrammes;
