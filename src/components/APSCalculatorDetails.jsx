import React, { useState } from "react";
import {
  Stack,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Tooltip
} from "@mui/material";
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ExpandMore as ExpandMoreIcon,
  School as SchoolIcon,
  EmojiEvents as TrophyIcon,
  Info as InfoIcon
} from "@mui/icons-material";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import SelectFieldWrapper from "./form-components/SelectFieldWrapper";
import { gradientPrimary } from "../theme";
import { alpha, keyframes } from "@mui/material/styles";

// Animation keyframes
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const apsLevels = [
  {
    label: "Level 7 (80-100%)",
    value: 7,
    color: "#4caf50",
    description: "Outstanding Achievement"
  },
  {
    label: "Level 6 (70-79%)",
    value: 6,
    color: "#8bc34a",
    description: "Meritorious Achievement"
  },
  {
    label: "Level 5 (60-69%)",
    value: 5,
    color: "#cddc39",
    description: "Substantial Achievement"
  },
  {
    label: "Level 4 (50-59%)",
    value: 4,
    color: "#ffeb3b",
    description: "Adequate Achievement"
  },
  {
    label: "Level 3 (40-49%)",
    value: 3,
    color: "#ff9800",
    description: "Moderate Achievement"
  },
  {
    label: "Level 2 (30-39%)",
    value: 2,
    color: "#ff5722",
    description: "Elementary Achievement"
  },
  {
    label: "Level 1 (0-29%)",
    value: 1,
    color: "#f44336",
    description: "Not Achieved"
  }
];

const defaultSubjects = [
  {
    label: "Mathematics",
    value: "Mathematics",
    category: "Core",
    important: true
  },
  {
    label: "Mathematical Literacy",
    value: "Mathematical Literacy",
    category: "Core",
    important: true
  },
  { label: "English", value: "English", category: "Core", important: true },
  {
    label: "Life Orientation",
    value: "Life Orientation",
    category: "Core",
    important: false
  },
  {
    label: "Physical Science",
    value: "Physical Science",
    category: "Science",
    important: false
  },
  {
    label: "Life Sciences",
    value: "Life Sciences",
    category: "Science",
    important: false
  },
  {
    label: "Accounting",
    value: "Accounting",
    category: "Commerce",
    important: false
  },
  {
    label: "Business Studies",
    value: "Business Studies",
    category: "Commerce",
    important: false
  },
  {
    label: "Economics",
    value: "Economics",
    category: "Commerce",
    important: false
  },
  {
    label: "Information Technology",
    value: "Information Technology",
    category: "Technology",
    important: false
  },
  {
    label: "Geography",
    value: "Geography",
    category: "Humanities",
    important: false
  },
  {
    label: "History",
    value: "History",
    category: "Humanities",
    important: false
  },
  {
    label: "Afrikaans",
    value: "Afrikaans",
    category: "Languages",
    important: false
  },
  {
    label: "isiZulu",
    value: "isiZulu",
    category: "Languages",
    important: false
  },
  { label: "Other", value: "Other", category: "Other", important: false }
];

const validationSchema = Yup.object().shape({
  subjects: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required("Subject is required"),
        aps: Yup.number()
          .min(1, "Please select a level")
          .required("Level is required")
      })
    )
    .min(6, "You need at least 6 subjects")
});

const initialSubjects = [
  { name: "Mathematics", aps: "" },
  { name: "English", aps: "" },
  { name: "Life Orientation", aps: "" },
  { name: "", aps: "" },
  { name: "", aps: "" },
  { name: "", aps: "" }
];

// APS requirement information
const apsRequirements = [
  {
    range: "42+",
    description: "Top Universities (UCT, Wits, UP)",
    color: "#4caf50"
  },
  {
    range: "35-41",
    description: "Good Universities (UWC, Rhodes, UKZN)",
    color: "#8bc34a"
  },
  {
    range: "28-34",
    description: "Most Universities & Colleges",
    color: "#ff9800"
  },
  {
    range: "20-27",
    description: "TVET Colleges & Some Universities",
    color: "#ff5722"
  },
  {
    range: "Below 20",
    description: "Limited Options Available",
    color: "#f44336"
  }
];

export default function APSCalculatorDetails() {
  const [showHelp, setShowHelp] = useState(false);

  const getScoreColor = (score) => {
    if (score >= 42) return "#4caf50";
    if (score >= 35) return "#8bc34a";
    if (score >= 28) return "#ff9800";
    if (score >= 20) return "#ff5722";
    return "#f44336";
  };

  const getScoreDescription = (score) => {
    if (score >= 42) return "Excellent! You qualify for top universities";
    if (score >= 35) return "Great! You have good university options";
    if (score >= 28) return "Good! Most programs are available to you";
    if (score >= 20) return "You can access many college programs";
    return "Consider improving your grades for more options";
  };

  return (
    <Stack
      sx={{
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        paddingY: 3,
        paddingX: { xs: 0 }
      }}
    >
      {/* Info Section */}
      <Grid container sx={{ mb: 3, width: { md: "54%", xs: "100%" } }}>
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, background: alpha("#1976d2", 0.05) }}>
            <CardContent>
              <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ mb: 2 }}
              >
                <SchoolIcon sx={{ color: "primary.main", fontSize: 28 }} />
                <Typography variant="h6" fontWeight={600} color="primary">
                  What is APS?
                </Typography>
                <Tooltip title="Click for more information">
                  <IconButton
                    size="small"
                    onClick={() => setShowHelp(!showHelp)}
                    sx={{ color: "primary.main" }}
                  >
                    <InfoIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                The Admission Point Score (APS) is calculated by adding your
                best 6 subject levels. Most universities require specific APS
                scores for different programs.
              </Typography>

              {showHelp && (
                <Accordion sx={{ mt: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="subtitle2" fontWeight={600}>
                      APS Requirements by Institution
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      {apsRequirements.map((req, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                          <Box
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              background: alpha(req.color, 0.1),
                              border: `1px solid ${alpha(req.color, 0.3)}`
                            }}
                          >
                            <Typography
                              variant="subtitle2"
                              fontWeight={600}
                              sx={{ color: req.color }}
                            >
                              APS {req.range}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {req.description}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Stack>
        <Formik
          initialValues={{ subjects: initialSubjects, result: undefined }}
          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting, setFieldValue }) => {
            // Calculate APS - sum of best 6 subjects (excluding Life Orientation for some calculations)
            const validSubjects = values.subjects.filter(
              (s) => s.name && s.aps
            );
            const total = validSubjects
              .sort((a, b) => Number(b.aps) - Number(a.aps))
              .slice(0, 6)
              .reduce((sum, s) => sum + Number(s.aps), 0);

            setFieldValue("result", total);
            setSubmitting(false);
          }}
        >
          {({ values, handleSubmit, setFieldValue, isSubmitting, errors }) => (
            <Form>
              <FieldArray name="subjects">
                {({ push, remove }) => (
                  <Stack>
                    {/* Subject Input Cards */}
                    <Grid container spacing={3}>
                      {values.subjects.map((subject, idx) => {
                        const selectedSubject = defaultSubjects.find(
                          (s) => s.value === subject.name
                        );
                        return (
                          <Grid item xs={12} md={6} key={idx}>
                            <Card
                              sx={{
                                borderRadius: 3,
                                transition: "all 0.3s ease",
                                "&:hover": {
                                  transform: "translateY(-2px)",
                                  boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
                                },
                                border: selectedSubject?.important
                                  ? `2px solid ${alpha("#1976d2", 0.3)}`
                                  : "1px solid #e0e0e0"
                              }}
                            >
                              <CardContent sx={{ p: 3 }}>
                                <Stack
                                  direction="row"
                                  justifyContent="space-between"
                                  alignItems="flex-start"
                                  sx={{ mb: 2 }}
                                >
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight={600}
                                  >
                                    Subject {idx + 1}
                                    {selectedSubject?.important && (
                                      <Chip
                                        label="Core"
                                        size="small"
                                        sx={{
                                          ml: 1,
                                          background: alpha("#1976d2", 0.1),
                                          color: "primary.main"
                                        }}
                                      />
                                    )}
                                  </Typography>
                                  {values.subjects.length > 6 && (
                                    <IconButton
                                      size="small"
                                      onClick={() => remove(idx)}
                                      sx={{ color: "error.main" }}
                                    >
                                      <RemoveIcon />
                                    </IconButton>
                                  )}
                                </Stack>

                                <Stack spacing={2}>
                                  <SelectFieldWrapper
                                    name={`subjects[${idx}].name`}
                                    label="Choose Subject"
                                    options={[
                                      { label: "Select Subject", value: "" },
                                      ...defaultSubjects
                                    ]}
                                    fullWidth
                                  />

                                  <SelectFieldWrapper
                                    name={`subjects[${idx}].aps`}
                                    label="Achievement Level"
                                    options={[
                                      { label: "Select Level", value: "" },
                                      ...apsLevels
                                    ]}
                                    fullWidth
                                    value={
                                      typeof subject.aps === "undefined" ||
                                      subject.aps === null
                                        ? ""
                                        : subject.aps
                                    }
                                  />

                                  {subject.aps && (
                                    <Box
                                      sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        background: alpha(
                                          apsLevels.find(
                                            (l) =>
                                              l.value === Number(subject.aps)
                                          )?.color || "#gray",
                                          0.1
                                        ),
                                        textAlign: "center"
                                      }}
                                    >
                                      <Typography
                                        variant="h4"
                                        fontWeight={700}
                                        sx={{
                                          color: apsLevels.find(
                                            (l) =>
                                              l.value === Number(subject.aps)
                                          )?.color
                                        }}
                                      >
                                        {subject.aps}
                                      </Typography>
                                      <Typography
                                        variant="caption"
                                        color="text.secondary"
                                      >
                                        {
                                          apsLevels.find(
                                            (l) =>
                                              l.value === Number(subject.aps)
                                          )?.description
                                        }
                                      </Typography>
                                    </Box>
                                  )}
                                </Stack>
                              </CardContent>
                            </Card>
                          </Grid>
                        );
                      })}
                    </Grid>

                    {/* Add Subject Button */}
                    {values.subjects.length < 8 && (
                      <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        onClick={() => push({ name: "", aps: "" })}
                        sx={{
                          py: 1.5,
                          borderRadius: 3,
                          borderStyle: "dashed",
                          "&:hover": {
                            background: alpha("#1976d2", 0.05)
                          }
                        }}
                      >
                        Add Another Subject
                      </Button>
                    )}

                    {/* Validation Errors */}
                    {errors.subjects && typeof errors.subjects === "string" && (
                      <Alert severity="warning" sx={{ borderRadius: 2 }}>
                        {errors.subjects}
                      </Alert>
                    )}
                  </Stack>
                )}
              </FieldArray>

              {/* Calculate Button */}
              <Button
                variant="contained"
                type="submit"
                size="large"
                disabled={isSubmitting}
                sx={{
                  mt: 4,
                  py: 2,
                  borderRadius: 3,
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  background: gradientPrimary,
                  boxShadow: "0 8px 32px rgba(25, 118, 210, 0.3)",
                  "&:hover": {
                    background: gradientPrimary,
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 40px rgba(25, 118, 210, 0.4)"
                  },
                  width: "100%",
                  transition: "all 0.3s ease"
                }}
              >
                Calculate My APS Score
              </Button>

              {/* Results Section */}
              {values.result !== undefined && (
                <Card
                  sx={{
                    mt: 4,
                    borderRadius: 4,
                    background: `linear-gradient(135deg, ${getScoreColor(
                      values.result
                    )}, ${alpha(getScoreColor(values.result), 0.8)})`,
                    color: "#fff",
                    animation: `${slideIn} 0.6s ease-out`,
                    boxShadow: `0 20px 60px ${alpha(
                      getScoreColor(values.result),
                      0.3
                    )}`
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Stack alignItems="center" spacing={2}>
                      <TrophyIcon
                        sx={{
                          fontSize: 48,
                          animation: `${pulse} 2s ease-in-out infinite`
                        }}
                      />
                      <Typography variant="h3" fontWeight={900}>
                        {values.result}
                      </Typography>
                      <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        Your APS Score
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ opacity: 0.9, maxWidth: 400 }}
                      >
                        {getScoreDescription(values.result)}
                      </Typography>

                      {/* Progress Bar */}
                      <Box sx={{ width: "100%", maxWidth: 400, mt: 2 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min((values.result / 42) * 100, 100)}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: alpha("#fff", 0.3),
                            "& .MuiLinearProgress-bar": {
                              backgroundColor: "#fff",
                              borderRadius: 4
                            }
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{ mt: 1, opacity: 0.8 }}
                        >
                          Maximum possible: 42 points
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              )}
            </Form>
          )}
        </Formik>
      </Stack>
    </Stack>
  );
}
