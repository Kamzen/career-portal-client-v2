import { useState } from "react";
import { ThemeProvider } from "@emotion/react";
import { themeLight } from "../theme";
import {
  Stack,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  TextField,
  InputAdornment,
  Avatar,
  Fade,
  Slide,
  Alert
} from "@mui/material";
import {
  ArrowForward,
  Search as SearchIcon,
  Business as BusinessIcon,
  Computer as ComputerIcon,
  AccountBalance as AccountBalanceIcon,
  ArrowBack as ArrowBackIcon
} from "@mui/icons-material";
import { alpha, keyframes } from "@mui/material/styles";
import { careers as guideCareers } from "../data/careerGuide";

// Animation keyframes
const fadeInUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
`;

// Prefer careers from guide; fallback to local defaults if missing
const careers = (guideCareers || []).map((c) => ({
  ...c,
  // Map string icon names to actual components if needed
  icon:
    c.icon === "ComputerIcon"
      ? ComputerIcon
      : c.icon === "AccountBalanceIcon"
      ? AccountBalanceIcon
      : c.icon === "BusinessIcon"
      ? BusinessIcon
      : ComputerIcon
}));

export default function SubjectChooserDetails() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedField, setSelectedField] = useState("All");

  const fields = ["All", ...new Set(careers.map((career) => career.field))];

  const filteredCareers = careers.filter((career) => {
    const matchesSearch =
      career.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.field.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesField =
      selectedField === "All" || career.field === selectedField;
    return matchesSearch && matchesField;
  });

  const getGradeColor = (grade) => {
    if (grade.includes("Level 7") || grade.includes("Level 6"))
      return "#4caf50";
    if (grade.includes("Level 5")) return "#ff9800";
    return "#2196f3";
  };

  return (
    <ThemeProvider theme={themeLight}>
      <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      {!selectedCareer ? (
        <>
          {/* Header Section */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                mb: 2,
                background: "linear-gradient(45deg, #2196f3, #4caf50)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Choose Your Career Path
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: 600, mx: "auto" }}
            >
              Explore different careers and discover the subjects you need to
              achieve your goals
            </Typography>
          </Box>

          {/* Search and Filter Section */}
          <Card
            sx={{ mb: 4, borderRadius: 3, background: alpha("#f5f5f5", 0.5) }}
          >
            <CardContent sx={{ p: 3 }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    placeholder="Search careers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      )
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 3,
                        background: "#fff"
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {fields.map((field) => (
                      <Chip
                        key={field}
                        label={field}
                        onClick={() => setSelectedField(field)}
                        variant={
                          selectedField === field ? "filled" : "outlined"
                        }
                        sx={{
                          borderRadius: 3,
                          "&:hover": { transform: "translateY(-1px)" },
                          transition: "all 0.2s ease"
                        }}
                      />
                    ))}
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Career Cards Grid */}
          <Grid container spacing={3}>
            {filteredCareers.map((career, index) => {
              const IconComponent = career.icon;
              return (
                <Grid item xs={12} md={6} lg={4} key={career.name}>
                  <Fade in timeout={500 + index * 100}>
                    <Card
                      sx={{
                        height: "100%",
                        cursor: "pointer",
                        borderRadius: 4,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: `0 20px 40px ${alpha(career.color, 0.2)}`
                        },
                        border: `1px solid ${alpha(career.color, 0.2)}`,
                        animation: `${fadeInUp} 0.6s ease-out ${
                          index * 0.1
                        }s both`
                      }}
                      onClick={() => setSelectedCareer(career)}
                    >
                      <CardContent sx={{ p: 3, height: "100%" }}>
                        <Stack spacing={2} height="100%">
                          {/* Header */}
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                          >
                            <Avatar
                              sx={{
                                width: 50,
                                height: 50,
                                background: alpha(career.color, 0.1),
                                color: career.color
                              }}
                            >
                              <IconComponent />
                            </Avatar>
                            <Box flex={1}>
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                color={career.color}
                              >
                                {career.name}
                              </Typography>
                              <Chip
                                label={career.field}
                                size="small"
                                sx={{
                                  background: alpha(career.color, 0.1),
                                  color: career.color,
                                  fontSize: "0.7rem"
                                }}
                              />
                            </Box>
                          </Stack>

                          {/* Description */}
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ flex: 1 }}
                          >
                            {career.description}
                          </Typography>

                          {/* Key Subjects Preview */}
                          <Box>
                            <Typography
                              variant="subtitle2"
                              fontWeight={600}
                              sx={{ mb: 1 }}
                            >
                              Key Subjects:
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap">
                              {career.subjects
                                .slice(0, 2)
                                .map((subject, idx) => (
                                  <Chip
                                    key={idx}
                                    label={`${subject.name} ${subject.grade}`}
                                    size="small"
                                    sx={{
                                      background: alpha(
                                        getGradeColor(subject.grade),
                                        0.1
                                      ),
                                      color: getGradeColor(subject.grade),
                                      fontSize: "0.7rem"
                                    }}
                                  />
                                ))}
                              {career.subjects.length > 2 && (
                                <Chip
                                  label={`+${career.subjects.length - 2} more`}
                                  size="small"
                                  variant="outlined"
                                  sx={{ fontSize: "0.7rem" }}
                                />
                              )}
                            </Stack>
                          </Box>

                          {/* Action */}
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "flex-end",
                              alignItems: "center",
                              mt: 2
                            }}
                          >
                            <Typography
                              variant="body2"
                              color="primary"
                              fontWeight={600}
                              sx={{ mr: 1 }}
                            >
                              View Details
                            </Typography>
                            <ArrowForward
                              sx={{ color: "primary.main", fontSize: 20 }}
                            />
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              );
            })}
          </Grid>

          {filteredCareers.length === 0 && (
            <Alert severity="info" sx={{ mt: 4, borderRadius: 3 }}>
              No careers found matching your search criteria. Try adjusting your
              filters.
            </Alert>
          )}
        </>
      ) : (
        /* Career Detail View */
        <Slide in direction="up" timeout={500}>
          <Box>
            {/* Back Button */}
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => setSelectedCareer(null)}
              sx={{ mb: 3, borderRadius: 3 }}
            >
              Back to Careers
            </Button>

            {/* Career Header */}
            <Card
              sx={{
                mb: 4,
                borderRadius: 4,
                background: `linear-gradient(135deg, ${
                  selectedCareer.color
                }, ${alpha(selectedCareer.color, 0.8)})`,
                color: "#fff"
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Stack direction="row" alignItems="center" spacing={3}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      background: "rgba(255,255,255,0.2)",
                      backdropFilter: "blur(10px)"
                    }}
                  >
                    <selectedCareer.icon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Box flex={1}>
                    <Typography variant="h3" fontWeight={900} sx={{ mb: 1 }}>
                      {selectedCareer.name}
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                      {selectedCareer.field}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      {selectedCareer.description}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* Career Info Grid */}
            <Grid container spacing={4}>
              {/* Subject Requirements */}
              <Grid item xs={12} md={8}>
                <Card sx={{ borderRadius: 4, height: "100%" }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="h5"
                      fontWeight={700}
                      sx={{ mb: 3, color: selectedCareer.color }}
                    >
                      Subject Requirements
                    </Typography>
                    <Stack spacing={3}>
                      {selectedCareer.subjects.map((subject, idx) => (
                        <Box
                          key={idx}
                          sx={{
                            p: 3,
                            borderRadius: 3,
                            background: alpha(
                              getGradeColor(subject.grade),
                              0.05
                            ),
                            border: `2px solid ${alpha(
                              getGradeColor(subject.grade),
                              subject.required ? 0.3 : 0.1
                            )}`,
                            animation: `${pulse} 2s ease-in-out infinite ${
                              idx * 0.2
                            }s`
                          }}
                        >
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                          >
                            <Box>
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={2}
                              >
                                <Typography variant="h6" fontWeight={600}>
                                  {subject.name}
                                </Typography>
                                {subject.required && (
                                  <Chip
                                    label="Required"
                                    size="small"
                                    sx={{
                                      background: alpha("#f44336", 0.1),
                                      color: "#f44336",
                                      fontWeight: 600
                                    }}
                                  />
                                )}
                              </Stack>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {subject.required
                                  ? "Essential for admission"
                                  : "Recommended for success"}
                              </Typography>
                            </Box>
                            <Box textAlign="right">
                              <Typography
                                variant="h5"
                                fontWeight={700}
                                sx={{ color: getGradeColor(subject.grade) }}
                              >
                                {subject.grade}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              {/* Career Info */}
              <Grid item xs={12} md={4}>
                <Stack spacing={3}>
                  {/* Salary Info */}
                  <Card sx={{ borderRadius: 4 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ mb: 2, color: selectedCareer.color }}
                      >
                        💰 Average Salary Range
                      </Typography>
                      <Typography
                        variant="h5"
                        fontWeight={700}
                        color="success.main"
                      >
                        {selectedCareer.averageSalary}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1 }}
                      >
                        Annual salary in South Africa
                      </Typography>
                    </CardContent>
                  </Card>

                  {/* Career Path */}
                  <Card sx={{ borderRadius: 4 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ mb: 2, color: selectedCareer.color }}
                      >
                        🚀 Career Prospects
                      </Typography>
                      <Typography variant="body1">
                        {selectedCareer.careerPath}
                      </Typography>
                    </CardContent>
                  </Card>

                  {/* Next Steps */}
                  <Card
                    sx={{
                      borderRadius: 4,
                      background: alpha(selectedCareer.color, 0.05)
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ mb: 2, color: selectedCareer.color }}
                      >
                        📋 Next Steps
                      </Typography>
                      <Stack spacing={1}>
                        <Typography variant="body2">
                          • Focus on required subjects
                        </Typography>
                        <Typography variant="body2">
                          • Research university programs
                        </Typography>
                        <Typography variant="body2">
                          • Calculate your APS score
                        </Typography>
                        <Typography variant="body2">
                          • Explore bursary opportunities
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Slide>
      )}
      </Box>
    </ThemeProvider>
  );
}
