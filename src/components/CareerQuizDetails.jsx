import { useState } from "react";
import { ThemeProvider } from "@emotion/react";
import {
  Stack,
  Typography,
  LinearProgress,
  Button,
  Card,
  CardContent,
  Box,
  Avatar,
  Grid,
  Chip,
  Fade,
  Slide,
  Alert,
  IconButton
} from "@mui/material";
import {
  Psychology as PsychologyIcon,
  Computer as ComputerIcon,
  AccountBalance as AccountBalanceIcon,
  Business as BusinessIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  ArrowForward as ArrowForwardIcon
} from "@mui/icons-material";
import { gradientPrimary, themeLight } from "../theme";
import { alpha, keyframes } from "@mui/material/styles";
import {
  quizQuestions as guideQuizQuestions,
  careerSuggestions as guideCareerSuggestions
} from "../data/careerGuide";

// Animation keyframes
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const localQuizQuestions = [
  {
    id: 1,
    question: "Do you enjoy working with numbers and financial data?",
    field: "Finance",
    icon: AccountBalanceIcon,
    description:
      "Finance careers involve managing money, investments, and financial planning"
  },
  {
    id: 2,
    question: "Are you interested in programming and building software?",
    field: "IT",
    icon: ComputerIcon,
    description:
      "IT careers focus on technology, software development, and digital solutions"
  }
  // ... (remaining local defaults)
];

const quizQuestions =
  guideQuizQuestions && guideQuizQuestions.length
    ? guideQuizQuestions.map((q) => ({
        ...q,
        icon:
          q.icon === "AccountBalanceIcon"
            ? AccountBalanceIcon
            : q.icon === "ComputerIcon"
              ? ComputerIcon
              : q.icon === "BusinessIcon"
                ? BusinessIcon
                : TrendingUpIcon
      }))
    : localQuizQuestions;

const localCareerSuggestions = {
  Finance: {
    icon: AccountBalanceIcon,
    color: "#4caf50",
    careers: [
      {
        name: "Chartered Accountant (CA)",
        description: "Professional accounting and auditing",
        salary: "R400k - R1.5M"
      }
    ]
  },
  IT: {
    icon: ComputerIcon,
    color: "#2196f3",
    careers: [
      {
        name: "Software Developer",
        description: "Application and system development",
        salary: "R300k - R800k"
      }
    ]
  },
  Business: {
    icon: BusinessIcon,
    color: "#ff9800",
    careers: [
      {
        name: "Business Analyst",
        description: "Process improvement and strategy",
        salary: "R350k - R750k"
      }
    ]
  }
};

const careerSuggestions = guideCareerSuggestions
  ? Object.fromEntries(
      Object.entries(guideCareerSuggestions).map(([key, val]) => [
        key,
        {
          ...val,
          icon:
            val.icon === "AccountBalanceIcon"
              ? AccountBalanceIcon
              : val.icon === "ComputerIcon"
                ? ComputerIcon
                : val.icon === "BusinessIcon"
                  ? BusinessIcon
                  : BusinessIcon
        }
      ])
    )
  : localCareerSuggestions;

export default function CareerQuizDetails() {
  return (
    <ThemeProvider theme={themeLight}>
      <CareerQuizContent />
    </ThemeProvider>
  );
}

function CareerQuizContent() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const handleAnswer = (answer) => {
    setAnswers([...answers, answer]);
    if (current < quizQuestions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setAnswers([]);
    setShowResult(false);
    setIsStarted(false);
  };

  // Calculate results
  const getTopField = () => {
    const counts = { Finance: 0, IT: 0, Business: 0 };
    answers.forEach((answer) => {
      if (counts[answer] !== undefined) counts[answer]++;
    });
    return Object.keys(counts).reduce((a, b) =>
      counts[a] > counts[b] ? a : b
    );
  };

  // Welcome Screen
  if (!isStarted) {
    return (
      <Box sx={{ width: "100%", maxWidth: { md: 800 }, mx: "auto" }}>
        <Fade in timeout={1000}>
          <Box sx={{ p: { md: 4, xs: 2 }, textAlign: "center" }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mx: "auto",
                mb: 3,
                background: "rgba(102, 126, 234, 0.2)",
                color: "#667eea",
                animation: `${pulse} 2s ease-in-out infinite`
              }}
            >
              <PsychologyIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography
              variant="h3"
              fontWeight={900}
              sx={{ mb: 2, color: "#667eea" }}
            >
              Career Awareness Quiz
            </Typography>
            <Typography
              variant="h6"
              sx={{ mb: 4, maxWidth: 500, mx: "auto", color: "text.secondary" }}
            >
              Discover your ideal career path through our interactive
              assessment. Answer {quizQuestions.length} quick questions to get
              personalized career recommendations.
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: "center", p: 2 }}>
                  <SchoolIcon
                    sx={{ fontSize: 48, mb: 1, color: "#667eea", opacity: 0.8 }}
                  />
                  <Typography variant="h6" fontWeight={600}>
                    {quizQuestions.length} Questions
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Quick and easy assessment
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: "center", p: 2 }}>
                  <TrendingUpIcon
                    sx={{ fontSize: 48, mb: 1, color: "#667eea", opacity: 0.8 }}
                  />
                  <Typography variant="h6" fontWeight={600}>
                    Personalized Results
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tailored career suggestions
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: "center", p: 2 }}>
                  <CheckCircleIcon
                    sx={{ fontSize: 48, mb: 1, color: "#667eea", opacity: 0.8 }}
                  />
                  <Typography variant="h6" fontWeight={600}>
                    Career Guidance
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Detailed career information
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => setIsStarted(true)}
              sx={{
                px: 4,
                py: 2,
                fontSize: "1.1rem",
                fontWeight: 700,
                background: "#667eea",
                color: "#fff",
                "&:hover": {
                  background: "#5a6fd8",
                  transform: "translateY(-2px)"
                },
                transition: "all 0.3s ease"
              }}
            >
              Start Career Quiz
            </Button>
          </Box>
        </Fade>
      </Box>
    );
  }

  // Results Screen
  if (showResult) {
    const topField = getTopField();
    const fieldData = careerSuggestions[topField];
    const IconComponent = fieldData.icon;

    return (
      <Box sx={{ width: "100%", maxWidth: 1000, mx: "auto" }}>
        <Slide in direction="up" timeout={800}>
          <Box>
            {/* Results Header */}
            <Card
              sx={{
                mb: 4,
                borderRadius: 4,
                background: `linear-gradient(135deg, ${
                  fieldData.color
                }, ${alpha(fieldData.color, 0.8)})`,
                color: "#fff",
                animation: `${slideIn} 0.8s ease-out`
              }}
            >
              <CardContent sx={{ p: 4, textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 3,
                    background: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  <IconComponent sx={{ fontSize: 50 }} />
                </Avatar>
                <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>
                  Your Career Match: {topField}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ opacity: 0.9, maxWidth: 600, mx: "auto" }}
                >
                  Based on your responses, you show strong alignment with{" "}
                  {topField.toLowerCase()} careers. Explore the opportunities
                  below!
                </Typography>
              </CardContent>
            </Card>

            {/* Career Suggestions */}
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{ mb: 3, textAlign: "center", color: fieldData.color }}
            >
              Recommended Careers
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
              {fieldData.careers.map((career, index) => (
                <Grid item xs={12} md={6} key={career.name}>
                  <Fade in timeout={1000 + index * 200}>
                    <Card
                      sx={{
                        height: "100%",
                        borderRadius: 3,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-5px)",
                          boxShadow: `0 10px 30px ${alpha(
                            fieldData.color,
                            0.2
                          )}`
                        },
                        border: `1px solid ${alpha(fieldData.color, 0.2)}`
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={2}
                          sx={{ mb: 2 }}
                        >
                          <Avatar
                            sx={{
                              width: 50,
                              height: 50,
                              background: alpha(fieldData.color, 0.1),
                              color: fieldData.color
                            }}
                          >
                            <IconComponent />
                          </Avatar>
                          <Box flex={1}>
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{ color: fieldData.color }}
                            >
                              {career.name}
                            </Typography>
                            <Chip
                              label={career.salary}
                              size="small"
                              sx={{
                                background: alpha(fieldData.color, 0.1),
                                color: fieldData.color,
                                fontSize: "0.7rem",
                                fontWeight: 600
                              }}
                            />
                          </Box>
                        </Stack>
                        <Typography variant="body2" color="text.secondary">
                          {career.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              ))}
            </Grid>

            {/* Next Steps */}
            <Alert
              severity="info"
              sx={{
                mb: 4,
                borderRadius: 3,
                background: alpha(fieldData.color, 0.05),
                border: `1px solid ${alpha(fieldData.color, 0.2)}`
              }}
            >
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                Next Steps:
              </Typography>
              <Typography variant="body2">
                • Research university programs in {topField.toLowerCase()} • Use
                our Subject Chooser to find required subjects • Calculate your
                APS score • Explore bursary and funding opportunities
              </Typography>
            </Alert>

            {/* Restart Button */}
            <Box sx={{ textAlign: "center" }}>
              <Button
                variant="outlined"
                size="large"
                startIcon={<RefreshIcon />}
                onClick={restartQuiz}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderColor: fieldData.color,
                  color: fieldData.color,
                  "&:hover": {
                    background: alpha(fieldData.color, 0.05),
                    borderColor: fieldData.color
                  }
                }}
              >
                Retake Quiz
              </Button>
            </Box>
          </Box>
        </Slide>
      </Box>
    );
  }

  // Quiz Questions
  const question = quizQuestions[current];
  const IconComponent = question.icon;

  return (
    <Box sx={{ width: "100%", maxWidth: 700, mx: "auto" }}>
      <Fade in timeout={500} key={current}>
        <Box>
          {/* Progress Section */}
          <Card
            sx={{ mb: 4, borderRadius: 3, background: alpha("#f5f5f5", 0.5) }}
          >
            <CardContent sx={{ p: 3 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Typography variant="h6" fontWeight={600}>
                  Question {current + 1} of {quizQuestions.length}
                </Typography>
                <IconButton
                  onClick={restartQuiz}
                  sx={{ color: "text.secondary" }}
                >
                  <RefreshIcon />
                </IconButton>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={(current / quizQuestions.length) * 100}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  background: alpha("#ddd", 0.3),
                  "& .MuiLinearProgress-bar": {
                    background: gradientPrimary,
                    borderRadius: 4
                  }
                }}
              />
            </CardContent>
          </Card>

          {/* Question Card */}
          <Card sx={{ borderRadius: 4, mb: 4 }}>
            <CardContent sx={{ p: 4, textAlign: "center" }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mx: "auto",
                  mb: 3,
                  background: alpha("#2196f3", 0.1),
                  color: "#2196f3"
                }}
              >
                <IconComponent sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography
                variant="h5"
                fontWeight={600}
                sx={{ mb: 2, lineHeight: 1.4 }}
              >
                {question.question}
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                {question.description}
              </Typography>

              {/* Answer Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => handleAnswer(question.field)}
                  sx={{
                    px: 4,
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    background: gradientPrimary,
                    minWidth: 120,
                    "&:hover": {
                      background: gradientPrimary,
                      transform: "translateY(-2px)"
                    },
                    transition: "all 0.3s ease"
                  }}
                >
                  Yes
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() =>
                    handleAnswer(
                      question.field === "Finance"
                        ? "IT"
                        : question.field === "IT"
                          ? "Business"
                          : "Finance"
                    )
                  }
                  sx={{
                    px: 4,
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    minWidth: 120,
                    "&:hover": {
                      transform: "translateY(-2px)"
                    },
                    transition: "all 0.3s ease"
                  }}
                >
                  No
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Fade>
    </Box>
  );
}
