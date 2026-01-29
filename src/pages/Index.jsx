import {
  Box,
  Button,
  Grid,
  Stack,
  Typography,
  Avatar,
  Container,
  Card,
  CardContent,
  Divider,
  Chip,
  useTheme,
  useMediaQuery,
  Fade,
  Slide
} from "@mui/material";
import {
  AppRegistration as AppRegistrationIcon,
  Login as LoginIcon,
  RocketLaunch as RocketLaunchIcon,
  School as SchoolIcon,
  Verified as VerifiedIcon,
  ArrowForward as ArrowForwardIcon,
  TrendingUp as TrendingUpIcon,
  Group as GroupIcon,
  Star as StarIcon,
  PlayCircle as PlayCircleIcon,
  CheckCircle as CheckCircleIcon,
  Timeline as TimelineIcon,
  Business as BusinessIcon,
  Psychology as PsychologyIcon,
  MenuBook as MenuBookIcon,
  Calculate as CalculateIcon
} from "@mui/icons-material";
import { Navigate, useNavigate } from "react-router-dom";
import { alpha, keyframes, ThemeProvider } from "@mui/material/styles";
import { gradientPrimary, gradientSecondary, themeLight } from "../theme";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import { useState, useEffect } from "react";

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const slideUp = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const Index = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [animateStats, setAnimateStats] = useState(false);
  const { data: userInfo } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => ApiQueries.userInfo(),
    retry: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => setAnimateStats(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { number: "25K+", label: "Active Learners", icon: GroupIcon },
    { number: "500+", label: "Programs Available", icon: SchoolIcon },
    { number: "85%", label: "Employment Rate", icon: TrendingUpIcon },
    { number: "200+", label: "Partner Companies", icon: BusinessIcon }
  ];

  const features = [
    {
      title: "AI-Powered Matching",
      description:
        "Smart algorithms match you with programs that align with your skills, interests, and career goals.",
      icon: RocketLaunchIcon,
      gradient: gradientPrimary
    },
    {
      title: "Industry Partnerships",
      description:
        "Direct connections with leading employers in finance and accounting sectors for guaranteed opportunities.",
      icon: BusinessIcon,
      gradient: gradientSecondary
    },
    {
      title: "Real-time Progress Tracking",
      description:
        "Monitor your application status, course progress, and career milestones in one unified dashboard.",
      icon: TimelineIcon,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "Verified Certifications",
      description:
        "Earn industry-recognized certificates that boost your credibility and open doors to new opportunities.",
      icon: VerifiedIcon,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Financial Analyst",
      company: "Standard Bank",
      image: "/src/images/CEO Picture Resized.jpg",
      quote:
        "The career portal connected me with the perfect program. Within 6 months, I landed my dream job!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Accounting Manager",
      company: "Deloitte",
      image: "/src/images/CEO Picture Resized.jpg",
      quote:
        "Exceptional platform with real opportunities. The matching system is incredibly accurate.",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Tax Consultant",
      company: "KPMG",
      image: "/src/images/CEO Picture Resized.jpg",
      quote:
        "From registration to employment - the journey was seamless. Highly recommend to anyone starting their career.",
      rating: 5
    }
  ];

  if (userInfo?.userType === "admin" || userInfo?.userType === "employer") {
    return <Navigate to="/dashboard" replace />;
  }

  if (userInfo?.userType === "student") {
    return <Navigate to="/student-home" replace />;
  }

  return (
    <ThemeProvider theme={themeLight}>
      <Box sx={{ overflow: "hidden", mx: 0, px: 0 }}>
        {/* Modern Hero Section */}
        <Box
          sx={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            background: "linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%)",
            px: 0
          }}
        >
          {/* Decorative Elements */}
          <Box
            sx={{
              position: "absolute",
              top: "10%",
              right: "5%",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(
                "#1ccaff",
                0.1
              )} 0%, transparent 70%)`,
              animation: `${float} 8s ease-in-out infinite`
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: "15%",
              left: "10%",
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(
                "#163683",
                0.08
              )} 0%, transparent 70%)`,
              animation: `${float} 6s ease-in-out infinite 1s`
            }}
          />

          {/* Content Container */}
          <Container
            maxWidth={false}
            sx={{
              position: "relative",
              zIndex: 3,
              px: { xs: 3, md: 6, lg: 8 }
            }}
          >
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={8} lg={7}>
                <Fade in timeout={1000}>
                  <Box sx={{ animation: `${slideUp} 0.8s ease-out` }}>
                    <Chip
                      label="🚀 New: AI-Powered Career Matching"
                      sx={{
                        mb: 3,
                        background: gradientPrimary,
                        color: "#fff",
                        fontWeight: 600,
                        boxShadow: "0 4px 12px rgba(22, 54, 131, 0.3)",
                        fontSize: "0.9rem",
                        height: 36
                      }}
                    />
                    <Typography
                      variant={isMobile ? "h3" : "h2"}
                      sx={{
                        fontWeight: 900,
                        lineHeight: 1.2,
                        mb: 3,
                        color: "#163683",
                        fontSize: isMobile ? "2.5rem" : "3.5rem"
                      }}
                    >
                      Launch Your Finance Career with Purpose
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "text.secondary",
                        mb: 5,
                        maxWidth: 600,
                        lineHeight: 1.8,
                        fontWeight: 400,
                        fontSize: "1.15rem"
                      }}
                    >
                      Join 25,000+ professionals who transformed their careers
                      through our AI-powered platform. Get matched with funded
                      programs, connect with industry leaders, and fast-track
                      your success.
                    </Typography>
                    <Stack
                      direction={{ xs: "column", md: "row" }}
                      spacing={2}
                      sx={{ mb: 5 }}
                    >
                      <Button
                        variant="text"
                        size="large"
                        startIcon={<LoginIcon />}
                        onClick={() => navigate("/login")}
                        sx={{
                          px: 3,
                          py: 2,
                          fontSize: "1.1rem",
                          fontWeight: 600,
                          // color: "#fff",
                          "&:hover": {
                            // background: alpha("#fff", 0.1),
                            transform: "translateY(-2px)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        Sign In
                      </Button>

                      <Button
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        onClick={() => navigate("/register")}
                        sx={{
                          px: 5,
                          py: 2,
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          background: gradientPrimary,
                          color: "#fff",
                          boxShadow: "0 8px 24px rgba(22, 54, 131, 0.25)",
                          borderRadius: 2,
                          "&:hover": {
                            transform: "translateY(-2px)",
                            boxShadow: "0 12px 32px rgba(22, 54, 131, 0.35)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        Start Your Journey
                      </Button>
                      <Button
                        variant="outlined"
                        size="large"
                        startIcon={<PlayCircleIcon />}
                        sx={{
                          px: 5,
                          py: 2,
                          fontSize: "1.1rem",
                          fontWeight: 600,
                          borderColor: "#163683",
                          borderWidth: 2,
                          color: "#163683",
                          borderRadius: 2,
                          "&:hover": {
                            borderColor: "#163683",
                            borderWidth: 2,
                            background: alpha("#163683", 0.05),
                            transform: "translateY(-2px)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        Watch Demo
                      </Button>
                    </Stack>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={{ xs: 2, sm: 3 }}
                      alignItems={{ xs: "flex-start", sm: "center" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          fontWeight: 600,
                          fontSize: "0.9rem"
                        }}
                      >
                        Trusted by learners at:
                      </Typography>
                      <Box sx={{ display: "flex", gap: 2.5, flexWrap: "wrap" }}>
                        <Chip
                          label="Standard Bank"
                          size="small"
                          sx={{
                            background: alpha("#163683", 0.08),
                            color: "#163683",
                            fontWeight: 600,
                            fontSize: "0.8rem"
                          }}
                        />
                        <Chip
                          label="Deloitte"
                          size="small"
                          sx={{
                            background: alpha("#163683", 0.08),
                            color: "#163683",
                            fontWeight: 600,
                            fontSize: "0.8rem"
                          }}
                        />
                        <Chip
                          label="KPMG"
                          size="small"
                          sx={{
                            background: alpha("#163683", 0.08),
                            color: "#163683",
                            fontWeight: 600,
                            fontSize: "0.8rem"
                          }}
                        />
                      </Box>
                    </Stack>
                  </Box>
                </Fade>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Stats Section */}
        <Box
          sx={{
            py: 10,
            background: "#fff",
            px: 0
          }}
        >
          <Container maxWidth={false} sx={{ px: { xs: 2, md: 6, lg: 8 } }}>
            <Grid container spacing={4}>
              {stats.map((stat, index) => (
                <Grid item xs={6} md={3} key={stat.label}>
                  <Fade in={animateStats} timeout={1000 + index * 200}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 3,
                        borderRadius: 3,
                        background: "#fff",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                        transition: "transform 0.3s ease",
                        "&:hover": { transform: "translateY(-5px)" }
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 60,
                          height: 60,
                          mx: "auto",
                          mb: 2,
                          background: gradientPrimary
                        }}
                      >
                        <stat.icon sx={{ fontSize: 30 }} />
                      </Avatar>
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 900,
                          color: "#163683",
                          mb: 1
                        }}
                      >
                        {stat.number}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Fade>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Quick Tools Section */}
        <Box
          sx={{
            py: 10,
            background: "linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%)",
            px: 0
          }}
        >
          <Container maxWidth={false} sx={{ px: { xs: 2, md: 6, lg: 8 } }}>
            <Box sx={{ textAlign: "center", mb: 6 }}>
              <Typography
                variant="h3"
                sx={{ fontWeight: 900, mb: 2, color: "#163683" }}
              >
                Explore Your Options
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 600, mx: "auto" }}
              >
                Use our interactive tools to discover career paths, choose
                subjects, and calculate your academic performance
              </Typography>
            </Box>
            <Grid container spacing={4}>
              {/* Career Awareness Card */}
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "#fff",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 20px 40px rgba(102, 126, 234, 0.3)"
                    }
                  }}
                  onClick={() =>
                    navigate("/career-quiz", { state: { from: "landing" } })
                  }
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                        background: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(10px)"
                      }}
                    >
                      <PsychologyIcon sx={{ fontSize: 40 }} />
                    </Avatar>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                      Career Awareness
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}
                    >
                      Discover your ideal career path through our comprehensive
                      career assessment quiz
                    </Typography>
                    <Button
                      variant="outlined"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": {
                          background: "rgba(255,255,255,0.1)",
                          borderColor: "#fff"
                        }
                      }}
                    >
                      Start Quiz
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Subject Chooser Card */}
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    borderRadius: 4,
                    background: gradientSecondary,
                    color: "#fff",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 20px 40px rgba(28, 202, 255, 0.3)"
                    }
                  }}
                  onClick={() =>
                    navigate("/subject-chooser", { state: { from: "landing" } })
                  }
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                        background: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(10px)"
                      }}
                    >
                      <MenuBookIcon sx={{ fontSize: 40 }} />
                    </Avatar>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                      Subject Chooser
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}
                    >
                      Get personalized subject recommendations based on your
                      career goals and interests
                    </Typography>
                    <Button
                      variant="outlined"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": {
                          background: "rgba(255,255,255,0.1)",
                          borderColor: "#fff"
                        }
                      }}
                    >
                      Choose Subjects
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* APS Calculator Card */}
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    borderRadius: 4,
                    background: gradientPrimary,
                    color: "#fff",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 20px 40px rgba(22, 54, 131, 0.3)"
                    }
                  }}
                  onClick={() =>
                    navigate("/aps-calculator", { state: { from: "landing" } })
                  }
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                        background: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(10px)"
                      }}
                    >
                      <CalculateIcon sx={{ fontSize: 40 }} />
                    </Avatar>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                      APS Calculator
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}
                    >
                      Calculate your Admission Point Score to see which programs
                      you qualify for
                    </Typography>
                    <Button
                      variant="outlined"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": {
                          background: "rgba(255,255,255,0.1)",
                          borderColor: "#fff"
                        }
                      }}
                    >
                      Calculate APS
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Features Section */}
        <Box sx={{ py: 10, px: 0, background: "#fff" }}>
          <Container maxWidth={false} sx={{ px: { xs: 2, md: 6, lg: 8 } }}>
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Typography
                variant="h3"
                sx={{ fontWeight: 900, mb: 2, color: "#163683" }}
              >
                Why Choose Our Platform?
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 600, mx: "auto" }}
              >
                We combine cutting-edge technology with industry expertise to
                accelerate your career growth
              </Typography>
            </Box>
            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} md={6} key={feature.title}>
                  <Slide in direction="up" timeout={1000 + index * 200}>
                    <Card
                      sx={{
                        height: "100%",
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: 4,
                        transition: "all 0.4s ease",
                        "&:hover": {
                          transform: "translateY(-10px)",
                          boxShadow: "0 20px 60px rgba(0,0,0,0.15)"
                        }
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 6,
                          background: feature.gradient
                        }}
                      />
                      <CardContent sx={{ p: 4 }}>
                        <Avatar
                          sx={{
                            width: 70,
                            height: 70,
                            mb: 3,
                            background: feature.gradient,
                            animation: `${pulse} 2s ease-in-out infinite`
                          }}
                        >
                          <feature.icon sx={{ fontSize: 35 }} />
                        </Avatar>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 700, mb: 2 }}
                        >
                          {feature.title}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{ lineHeight: 1.7 }}
                        >
                          {feature.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Slide>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Testimonials Section */}
        <Box
          sx={{
            py: 10,
            background: gradientPrimary,
            color: "#fff",
            px: 0
          }}
        >
          <Container maxWidth={false} sx={{ px: { xs: 2, md: 6, lg: 8 } }}>
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
                Success Stories
              </Typography>
              <Typography
                variant="h6"
                sx={{ opacity: 0.9, maxWidth: 600, mx: "auto" }}
              >
                Join thousands who've transformed their careers through our
                platform
              </Typography>
            </Box>
            <Grid container spacing={4}>
              {testimonials.map((testimonial, index) => (
                <Grid item xs={12} md={4} key={testimonial.name}>
                  <Fade in timeout={1500 + index * 300}>
                    <Card
                      sx={{
                        height: "100%",
                        background: alpha("#fff", 0.95),
                        backdropFilter: "blur(20px)",
                        borderRadius: 3,
                        transition: "transform 0.3s ease",
                        "&:hover": { transform: "scale(1.05)" }
                      }}
                    >
                      <CardContent sx={{ p: 4 }}>
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <StarIcon
                              key={i}
                              sx={{ color: "#ffc107", fontSize: 20 }}
                            />
                          ))}
                        </Stack>
                        <Typography
                          variant="body1"
                          sx={{
                            mb: 3,
                            fontStyle: "italic",
                            color: "text.primary"
                          }}
                        >
                          "{testimonial.quote}"
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            src={testimonial.image}
                            sx={{ width: 50, height: 50 }}
                          />
                          <Box>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, color: "text.primary" }}
                            >
                              {testimonial.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {testimonial.role} at {testimonial.company}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box
          sx={{
            py: 10,
            background: `linear-gradient(135deg, #163683 0%, #1ccaff 100%)`,
            color: "#fff",
            position: "relative",
            overflow: "hidden",
            px: 0
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "-50%",
              right: "-10%",
              width: 400,
              height: 400,
              borderRadius: "50%",
              background: alpha("#fff", 0.1),
              animation: `${float} 6s ease-in-out infinite`
            }}
          />
          <Container
            maxWidth={false}
            sx={{
              position: "relative",
              zIndex: 2,
              px: { xs: 2, md: 6, lg: 8 }
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 3 }}>
                Ready to Transform Your Career?
              </Typography>
              <Typography
                variant="h6"
                sx={{ mb: 5, opacity: 0.9, lineHeight: 1.6 }}
              >
                Join 25,000+ professionals who chose to invest in their future.
                Start your journey today with our AI-powered career matching
                platform.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                justifyContent="center"
                alignItems="center"
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<AppRegistrationIcon />}
                  onClick={() => navigate("/register")}
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    background: "#fff",
                    color: "#163683",
                    boxShadow: "0 10px 40px rgba(255,255,255,0.3)",
                    "&:hover": {
                      background: alpha("#fff", 0.9),
                      transform: "translateY(-3px)",
                      boxShadow: "0 15px 50px rgba(255,255,255,0.4)"
                    },
                    transition: "all 0.3s ease"
                  }}
                >
                  Get Started Free
                </Button>
                <Button
                  variant="text"
                  size="large"
                  startIcon={<LoginIcon />}
                  onClick={() => navigate("/login")}
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#fff",
                    "&:hover": {
                      background: alpha("#fff", 0.1),
                      transform: "translateY(-2px)"
                    },
                    transition: "all 0.3s ease"
                  }}
                >
                  Sign In
                </Button>
              </Stack>
              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 2
                }}
              >
                <CheckCircleIcon sx={{ color: "#4caf50" }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  No credit card required • Free forever • Setup in 2 minutes
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Index;
