import {
  Avatar,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
  Box,
  Chip,
  Alert,
  Fade,
  Slide,
  useTheme,
  Button,
  Divider
} from "@mui/material";
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  Fingerprint as FingerprintIcon,
  Place as PlaceIcon,
  Public as PublicIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  EmojiEvents as TrophyIcon,
  Person as PersonIcon,
  Analytics as AnalyticsIcon,
  Notifications as NotificationsIcon,
  LibraryBooks as ProgrammesIcon,
  MenuBook as MenuBookIcon,
  Block as BlockIcon,
  DeleteForever as DeleteForeverIcon
} from "@mui/icons-material";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, Outlet } from "react-router-dom";
import ApiQueries from "../apiQuries";
import EditLearnerBasicInformation from "./modals/EditLearnerBasicInformation";
import EditAddressInforModal from "./modals/AddressInforModal";
import { SignOutButton } from "./SignOutButton";
import DeactivateAccountModal from "./modals/DeactivateAccountModal";
import DeleteAccountModal from "./modals/DeleteAccountModal";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const fadeInUp = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0px); }
`;

const StudentsHome = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh"
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <Box sx={{ animation: `${pulse} 2s ease-in-out infinite` }}>
            <PersonIcon sx={{ fontSize: 60, color: "primary.main" }} />
          </Box>
          <Typography variant="h6" color="text.secondary">
            Loading your profile...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Stack sx={{ py: 3, borderWidth: 3, borderColor: "red" }}>
      <Fade in timeout={1000}>
        <Box>
          {/* Welcome Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                background: gradientPrimary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
                animation: `${fadeInUp} 0.8s ease-out`
              }}
            >
              Welcome back, {data?.firstName}! 👋
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}
            >
              Ready to continue your career journey?
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {/* Profile Card */}
            <Grid item xs={12} lg={4}>
              <Slide in direction="right" timeout={800}>
                <Card
                  sx={{
                    borderRadius: 4,
                    height: "fit-content",
                    background: `linear-gradient(135deg, ${alpha(
                      theme.palette.primary.main,
                      0.05
                    )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                    border: `1px solid ${alpha(
                      theme.palette.primary.main,
                      0.1
                    )}`
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Profile Header */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      sx={{ mb: 3 }}
                    >
                      <Box sx={{ position: "relative" }}>
                        <Avatar
                          sx={{
                            width: 80,
                            height: 80,
                            background: gradientPrimary,
                            fontSize: "2rem",
                            fontWeight: 900,
                            animation: `${float} 3s ease-in-out infinite`
                          }}
                        >
                          {data?.firstName?.charAt(0)}
                          {data?.lastName?.charAt(0)}
                        </Avatar>
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: -2,
                            right: -2,
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            background: "#4caf50",
                            border: "2px solid white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: "white"
                            }}
                          />
                        </Box>
                      </Box>
                      <EditLearnerBasicInformation userInfo={data} />
                    </Stack>

                    {/* Profile Info */}
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="h5"
                        fontWeight={700}
                        sx={{ mb: 0.5 }}
                      >
                        {data?.firstName} {data?.middleName || ""}{" "}
                        {data?.lastName}
                      </Typography>
                      <Chip
                        icon={<TrophyIcon />}
                        label={
                          data?.studentInformation?.careerStatus ||
                          "Update your status"
                        }
                        variant={
                          data?.studentInformation?.careerStatus
                            ? "filled"
                            : "outlined"
                        }
                        color={
                          data?.studentInformation?.careerStatus
                            ? "primary"
                            : "default"
                        }
                        sx={{ mb: 2 }}
                      />
                    </Box>

                    {/* Contact Details */}
                    <Stack spacing={2}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            background: alpha("#4caf50", 0.1)
                          }}
                        >
                          <EmailIcon sx={{ color: "#4caf50" }} />
                        </Avatar>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Email
                          </Typography>
                          <Typography variant="body1" fontWeight={600}>
                            {data?.email}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            background: alpha("#2196f3", 0.1)
                          }}
                        >
                          <PhoneIcon sx={{ color: "#2196f3" }} />
                        </Avatar>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Phone
                          </Typography>
                          <Typography variant="body1" fontWeight={600}>
                            {data?.studentInformation?.mobileNumber
                              ? `+27 ${data?.studentInformation?.mobileNumber}`
                              : "Not provided"}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            background: alpha("#ff9800", 0.1)
                          }}
                        >
                          <FingerprintIcon sx={{ color: "#ff9800" }} />
                        </Avatar>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {data?.studentInformation?.identificationNumber
                              ? "ID Number"
                              : "Passport"}
                          </Typography>
                          <Typography variant="body1" fontWeight={600}>
                            {data?.studentInformation?.identificationNumber ||
                              data?.studentInformation?.passportNumber ||
                              "Not provided"}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            background: alpha("#9c27b0", 0.1)
                          }}
                        >
                          <PublicIcon sx={{ color: "#9c27b0" }} />
                        </Avatar>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            Race
                          </Typography>
                          <Typography variant="body1" fontWeight={600}>
                            {data?.studentInformation?.race || "Not specified"}
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>

                    {/* Address Section */}
                    <Box
                      sx={{
                        mt: 3,
                        pt: 3,
                        borderTop: `1px solid ${alpha(
                          theme.palette.divider,
                          0.5
                        )}`
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 2 }}
                      >
                        <Stack direction="row" alignItems="center" gap={1}>
                          <PlaceIcon sx={{ color: "primary.main" }} />
                          <Typography variant="subtitle1" fontWeight={600}>
                            Address
                          </Typography>
                        </Stack>
                        <EditAddressInforModal
                          studentAddress={data?.studentAddress}
                        />
                      </Stack>

                      {data?.studentAddress ? (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ lineHeight: 1.6 }}
                        >
                          {data.studentAddress.streetNumber &&
                            `${data.studentAddress.streetNumber}, `}
                          {data.studentAddress.streetName &&
                            `${data.studentAddress.streetName}, `}
                          {data.studentAddress.suburb &&
                            `${data.studentAddress.suburb}, `}
                          {data.studentAddress.city &&
                            `${data.studentAddress.city}, `}
                          {data.studentAddress.province &&
                            `${data.studentAddress.province}, `}
                          {data.studentAddress.postalCode}
                        </Typography>
                      ) : (
                        <Alert severity="warning" sx={{ borderRadius: 2 }}>
                          <Typography variant="body2">
                            Address required for program placement
                          </Typography>
                        </Alert>
                      )}
                    </Box>

                    {/* Sign Out Section */}
                    <Box
                      sx={{
                        mt: 3,
                        pt: 3,
                        borderTop: `1px solid ${alpha(
                          theme.palette.divider,
                          0.5
                        )}`
                      }}
                    >
                      <Stack spacing={2}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center"
                          }}
                        >
                          <SignOutButton />
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ textAlign: "center", fontWeight: 600 }}
                        >
                          Account Management
                        </Typography>

                        <DeactivateAccountModal userId={data?.id}>
                          <Button
                            variant="outlined"
                            color="warning"
                            fullWidth
                            startIcon={<BlockIcon />}
                            sx={{
                              borderRadius: 2,
                              py: 1,
                              textTransform: "none",
                              fontWeight: 600,
                              "&:hover": {
                                background: alpha("#ff9800", 0.1)
                              }
                            }}
                          >
                            Deactivate Account
                          </Button>
                        </DeactivateAccountModal>

                        <DeleteAccountModal userId={data?.id}>
                          <Button
                            variant="outlined"
                            color="error"
                            fullWidth
                            startIcon={<DeleteForeverIcon />}
                            sx={{
                              borderRadius: 2,
                              py: 1,
                              textTransform: "none",
                              fontWeight: 600,
                              "&:hover": {
                                background: alpha("#f44336", 0.1)
                              }
                            }}
                          >
                            Delete Account
                          </Button>
                        </DeleteAccountModal>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Slide>
            </Grid>

            {/* Quick Actions & Dashboard */}
            <Grid item xs={12} lg={8}>
              <Stack spacing={3}>
                {/* Quick Actions */}
                <Slide in direction="left" timeout={800}>
                  <Card sx={{ borderRadius: 4 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
                        Quick Actions
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              window.open("/subject-chooser", "_blank")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#4caf50", 0.05),
                              border: `1px solid ${alpha("#4caf50", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#4caf50",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <SchoolIcon
                                sx={{ fontSize: 40, color: "#4caf50" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                Subject Chooser
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                Find the right subjects for your career
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>

                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              window.open("/aps-calculator", "_blank")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#2196f3", 0.05),
                              border: `1px solid ${alpha("#2196f3", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#2196f3",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <AnalyticsIcon
                                sx={{ fontSize: 40, color: "#2196f3" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                APS Calculator
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                Calculate your university points
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>

                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              window.open("/career-quiz", "_blank")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#ff9800", 0.05),
                              border: `1px solid ${alpha("#ff9800", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#ff9800",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <TrendingUpIcon
                                sx={{ fontSize: 40, color: "#ff9800" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                Career Quiz
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                Discover your ideal career path
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>

                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              window.open("/career-guide", "_blank")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#673ab7", 0.05),
                              border: `1px solid ${alpha("#673ab7", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#673ab7",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <MenuBookIcon
                                sx={{ fontSize: 40, color: "#673ab7" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                Career Guide
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                Get guidance for your career journey
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>

                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              window.open("/notifications", "_blank")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#9c27b0", 0.05),
                              border: `1px solid ${alpha("#9c27b0", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#9c27b0",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <NotificationsIcon
                                sx={{ fontSize: 40, color: "#9c27b0" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                Notifications
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                View your latest updates
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>

                        <Grid item xs={6} sm={6} md={4} lg={2}>
                          <Card
                            onClick={() =>
                              navigate("/student-home/open-programmes")
                            }
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: alpha("#00bcd4", 0.05),
                              border: `1px solid ${alpha("#00bcd4", 0.2)}`,
                              cursor: "pointer",
                              transition: "all 0.3s ease",
                              height: 140,
                              display: "flex",
                              alignItems: "center",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: `0 8px 25px ${alpha(
                                  "#00bcd4",
                                  0.15
                                )}`
                              }
                            }}
                          >
                            <Stack
                              alignItems="center"
                              spacing={1}
                              sx={{ textAlign: "center", width: "100%" }}
                            >
                              <ProgrammesIcon
                                sx={{ fontSize: 40, color: "#00bcd4" }}
                              />
                              <Typography variant="subtitle1" fontWeight={600}>
                                Open Programmes
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden"
                                }}
                              >
                                Browse available study programmes
                              </Typography>
                            </Stack>
                          </Card>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Slide>

                {/* Main Content Area */}
                <Box>
                  <Outlet />
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Stack>
  );
};

export default StudentsHome;
