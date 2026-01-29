import {
  Autocomplete,
  Button,
  Checkbox,
  CircularProgress,
  FormControl,
  Stack,
  TextField,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Chip,
  Fade,
  Avatar,
  IconButton,
  Container,
  Skeleton
} from "@mui/material";
import React, { useState, useRef } from "react";
import {
  CheckBox as CheckBoxIcon,
  CheckBoxOutlineBlank as CheckBoxOutlineBlankIcon,
  School as SchoolIcon,
  AccessTime as DurationIcon,
  TrendingUp as TrendingUpIcon,
  EmojiEvents as TrophyIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Bookmark as BookmarkIcon,
  Search as SearchIcon,
  Check as CheckIcon,
  Info as InfoIcon
} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import AlertPopup from "./AlertPopup";
import ProgrammeDetailsModal from "./modals/ProgrammeDetailsModal";
import { alpha, keyframes, useTheme } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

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

const LearnerProgrammes = () => {
  const theme = useTheme();
  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;
  const queryClient = useQueryClient();
  const [bookmarkedPrograms, setBookmarkedPrograms] = useState(new Set());
  const [selectedPrograms, setSelectedPrograms] = useState(new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgramme, setSelectedProgramme] = useState(null);
  const formikRef = useRef({ setFieldValue: null, values: null });

  const { data, isLoading } = useQuery({
    queryKey: ["programmes"],
    queryFn: () => {
      return ApiQueries.getAllProgrammes();
    }
  });

  const { data: userData } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  const {
    mutate,
    isLoading: loading,
    isSuccess,
    error,
    data: saveData
  } = useMutation({
    mutationFn: (formData) => {
      return ApiQueries.saveLearnerProgrammes(formData);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries("userInfo");
    }
  });

  const handleBookmark = (programId) => {
    const newBookmarks = new Set(bookmarkedPrograms);
    if (newBookmarks.has(programId)) {
      newBookmarks.delete(programId);
    } else {
      newBookmarks.add(programId);
    }
    setBookmarkedPrograms(newBookmarks);
  };

  const handleProgramSelect = (program) => {
    const newSelected = new Set(selectedPrograms);
    const currentFormValues = formikRef.current.values?.programmes || [];
    let updatedPrograms = [...currentFormValues];

    if (newSelected.has(program.id)) {
      newSelected.delete(program.id);
      // Remove from form values
      updatedPrograms = updatedPrograms.filter((p) => p.id !== program.id);
    } else {
      newSelected.add(program.id);
      // Add to form values if not already there
      if (!updatedPrograms.some((p) => p.id === program.id)) {
        updatedPrograms = [...updatedPrograms, program];
      }
    }

    setSelectedPrograms(newSelected);

    // Update Formik field if setter is available
    if (formikRef.current.setFieldValue) {
      formikRef.current.setFieldValue("programmes", updatedPrograms);
    }
  };

  const handleReadMore = (program) => {
    setSelectedProgramme(program);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProgramme(null);
  };

  const filteredPrograms = data?.programmes?.programmes || [];

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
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
      </Container>
    );
  }

  let studentProgrammes = [];

  if (userData?.studentProgrammes?.length > 0) {
    studentProgrammes = userData?.studentProgrammes?.map((programme) => {
      return programme.programmes;
    });
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Learner Programmes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Explore and select programmes that align with your career goals
          </Typography>
        </Box>
      </Stack>

      {/* Programme Cards Grid */}
      <Fade in timeout={1000}>
        <Box
          sx={{
            maxHeight: { xs: "70vh", md: "65vh" },
            overflowY: "auto",
            pr: { md: 1 },
            mb: 6
          }}
        >
          <Grid container spacing={3}>
            {filteredPrograms.map((programme, index) => {
              const isSelected =
                selectedPrograms.has(programme.id) ||
                studentProgrammes.some((sp) => sp.id === programme.id);
              const isBookmarked = bookmarkedPrograms.has(programme.id);

              return (
                <Grid item xs={12} md={12} xl={6} key={programme.id}>
                  <Fade in timeout={600 + index * 100}>
                    <Card
                      sx={{
                        height: { xs: "auto", md: 280 },
                        borderRadius: 4,
                        transition: "all 0.4s ease",
                        position: "relative",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        background: isSelected
                          ? `linear-gradient(135deg, ${alpha(
                              theme.palette.primary.main,
                              0.08
                            )} 0%, ${alpha(
                              theme.palette.secondary.main,
                              0.08
                            )} 100%)`
                          : "white",
                        border: isSelected
                          ? `2px solid ${theme.palette.primary.main}`
                          : `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: `0 20px 40px ${alpha("#000", 0.15)}`,
                          "& .card-actions": {
                            opacity: 1,
                            transform: "translateY(0)"
                          }
                        },
                        animation: `${slideIn} 0.6s ease-out ${
                          index * 0.1
                        }s both`,
                        cursor: "pointer"
                      }}
                    >
                      {/* Card Header */}
                      <Box
                        sx={{
                          p: 3,
                          pb: 2,
                          background: isSelected
                            ? `linear-gradient(135deg, ${alpha(
                                theme.palette.primary.main,
                                0.1
                              )} 0%, ${alpha(
                                theme.palette.secondary.main,
                                0.1
                              )} 100%)`
                            : `linear-gradient(135deg, ${alpha(
                                "#f8f9fa",
                                0.8
                              )} 0%, ${alpha("#fff", 0.8)} 100%)`,
                          position: "relative"
                        }}
                      >
                        {/* Status Indicators */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            display: "flex",
                            gap: 1
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBookmark(programme.id);
                            }}
                            sx={{
                              background: alpha("#fff", 0.9),
                              backdropFilter: "blur(10px)",
                              "&:hover": {
                                background: alpha("#fff", 1),
                                transform: "scale(1.1)"
                              }
                            }}
                          >
                            {isBookmarked ? (
                              <BookmarkIcon color="primary" />
                            ) : (
                              <BookmarkBorderIcon />
                            )}
                          </IconButton>
                        </Box>

                        {/* Programme Info */}
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                              color: "white",
                              animation: `${float} 4s ease-in-out infinite ${
                                index * 0.5
                              }s`
                            }}
                          >
                            <SchoolIcon sx={{ fontSize: 28 }} />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{
                                mb: 1,
                                lineHeight: 1.2,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                              }}
                            >
                              {programme.title}
                            </Typography>
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ flexWrap: "wrap", gap: 0.5 }}
                            >
                              <Chip
                                icon={<TrendingUpIcon />}
                                label="Popular"
                                size="small"
                                color="success"
                                variant="outlined"
                                sx={{ height: 20, fontSize: "0.7rem" }}
                              />
                              {isSelected && (
                                <Chip
                                  icon={<CheckIcon />}
                                  label="Selected"
                                  size="small"
                                  color="primary"
                                  sx={{
                                    height: 20,
                                    fontSize: "0.7rem",
                                    background: gradientPrimary,
                                    color: "white"
                                  }}
                                />
                              )}
                            </Stack>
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
                          pt: 1
                        }}
                      >
                        {/* Description */}
                        {/* <Typography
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
                      >
                        {programme.description}
                      </Typography> */}

                        {/* Programme Stats */}
                        <Stack spacing={2} sx={{ mb: 3 }}>
                          {programme.duration && (
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1
                              }}
                            >
                              <DurationIcon
                                sx={{ fontSize: 16, color: "text.secondary" }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Duration: {programme.duration}
                              </Typography>
                            </Box>
                          )}
                        </Stack>

                        {/* Action Buttons */}
                        <Stack spacing={1}>
                          <Button
                            variant={isSelected ? "contained" : "outlined"}
                            fullWidth
                            onClick={(e) => {
                              e.stopPropagation();
                              handleProgramSelect(programme);
                            }}
                            sx={{
                              borderRadius: 2,
                              py: 1,
                              ...(isSelected && {
                                background: gradientPrimary,
                                "&:hover": {
                                  background: gradientPrimary,
                                  filter: "brightness(1.05)"
                                }
                              })
                            }}
                          >
                            {isSelected ? "Selected" : "Select Programme"}
                          </Button>

                          <Button
                            variant="text"
                            fullWidth
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReadMore(programme);
                            }}
                            startIcon={<InfoIcon />}
                            sx={{
                              borderRadius: 2,
                              color: "primary.main",
                              "&:hover": {
                                background: alpha(
                                  theme.palette.primary.main,
                                  0.08
                                )
                              }
                            }}
                          >
                            Read More
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Fade>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Fade>

      {/* Programme Details Modal */}
      <ProgrammeDetailsModal
        open={modalOpen}
        onClose={handleCloseModal}
        programme={selectedProgramme}
        isSelected={
          selectedPrograms.has(selectedProgramme?.id) ||
          studentProgrammes.some((sp) => sp.id === selectedProgramme?.id)
        }
        onToggleSelect={handleProgramSelect}
      />

      {/* Selection Form */}
      <Fade in timeout={1200}>
        <Card
          sx={{
            borderRadius: 4,
            background: `linear-gradient(135deg, ${alpha(
              "#fff",
              0.95
            )} 0%, ${alpha("#f8f9fa", 0.95)} 100%)`,
            backdropFilter: "blur(20px)",
            border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            overflow: "hidden",
            position: "relative"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: gradientPrimary
            }}
          />

          <CardContent sx={{ p: 4 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              sx={{ mb: 4 }}
            >
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: gradientPrimary
                }}
              >
                <TrophyIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Finalize Your Selection
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Choose programmes that align with your career aspirations
                </Typography>
              </Box>
            </Stack>

            <Formik
              initialValues={{
                userId: userData?.id || "",
                programmes: studentProgrammes || "",
                completed:
                  userData?.studentProgrammes?.length > 0 ? true : false
              }}
              validationSchema={Yup.object().shape({
                programmes: Yup.array().required(
                  "Please select at least one programme"
                )
              })}
              onSubmit={(values) => {
                mutate(values);
              }}
              enableReinitialize
            >
              {({ setFieldValue, values, errors }) => {
                // Store setFieldValue and values in ref for use in card click handlers
                formikRef.current = { setFieldValue, values };

                return (
                  <Form>
                    <Stack spacing={4}>
                      {/* Autocomplete Selection */}
                      <FormControl fullWidth>
                        <Autocomplete
                          multiple
                          options={data?.programmes || []}
                          value={values?.programmes || []}
                          isOptionEqualToValue={(option, value) => {
                            return (
                              JSON.stringify(option) === JSON.stringify(value)
                            );
                          }}
                          onChange={(e, value) => {
                            setFieldValue("programmes", value);
                          }}
                          disableCloseOnSelect
                          getOptionLabel={(option) => option.title}
                          renderOption={(props, option, { selected }) => {
                            return (
                              <li {...props} key={option.id}>
                                <Checkbox
                                  icon={icon}
                                  checkedIcon={checkedIcon}
                                  style={{ marginRight: 12 }}
                                  checked={selected}
                                />
                                <Avatar
                                  sx={{
                                    mr: 2,
                                    width: 32,
                                    height: 32,
                                    background: alpha(
                                      theme.palette.primary.main,
                                      0.1
                                    )
                                  }}
                                >
                                  <SchoolIcon
                                    sx={{ fontSize: 16, color: "primary.main" }}
                                  />
                                </Avatar>
                                <Box>
                                  <Typography variant="body2" fontWeight={600}>
                                    {option.title}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {option.description?.substring(0, 80)}...
                                  </Typography>
                                </Box>
                              </li>
                            );
                          }}
                          renderInput={(params) => (
                            <TextField
                              fullWidth
                              {...params}
                              label="Search & Select Programmes"
                              placeholder="Type to search for programmes..."
                              error={!!errors.programmes}
                              helperText={errors.programmes}
                              InputProps={{
                                ...params.InputProps,
                                startAdornment: (
                                  <>
                                    <SearchIcon
                                      sx={{ mr: 1, color: "text.secondary" }}
                                    />
                                    {params.InputProps.startAdornment}
                                  </>
                                )
                              }}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: 3
                                }
                              }}
                            />
                          )}
                        />
                      </FormControl>

                      {/* Submit Button */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {values.programmes?.length || 0} programmes selected
                          </Typography>
                        </Box>

                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          disabled={loading}
                          sx={{
                            py: 1.5,
                            px: 4,
                            borderRadius: 3,
                            background: gradientPrimary,
                            fontWeight: 600,
                            textTransform: "none",
                            fontSize: "1rem",
                            "&:hover": {
                              background: gradientPrimary,
                              filter: "brightness(1.05)",
                              transform: "translateY(-2px)",
                              boxShadow: `0 8px 25px ${alpha(
                                theme.palette.primary.main,
                                0.3
                              )}`
                            },
                            "&:disabled": {
                              background: alpha(
                                theme.palette.action.disabled,
                                0.12
                              )
                            }
                          }}
                        >
                          {loading ? (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={1}
                            >
                              <CircularProgress
                                size={20}
                                sx={{ color: "white" }}
                              />
                              <Typography>Saving...</Typography>
                            </Stack>
                          ) : (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={1}
                            >
                              <CheckIcon />
                              <Typography>Save My Selection</Typography>
                            </Stack>
                          )}
                        </Button>
                      </Stack>
                    </Stack>
                  </Form>
                );
              }}
            </Formik>
          </CardContent>
        </Card>
      </Fade>

      {/* Alert Messages */}
      {error && (
        <AlertPopup
          open={true}
          message={error?.response?.data?.message || "Internal server error"}
          severity="error"
        />
      )}
      {isSuccess && saveData && (
        <AlertPopup open={true} message={saveData.message} />
      )}
    </Container>
  );
};

export default LearnerProgrammes;
