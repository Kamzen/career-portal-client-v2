import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Stack,
  Box,
  Typography,
  FormControlLabel,
  Switch,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  CircularProgress
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import { gradientPrimary } from "../../theme";

const AddEditQuestionModal = ({
  open,
  onClose,
  onSave,
  question = null,
  isLoading = false
}) => {
  const [options, setOptions] = useState([]);
  const [optionInput, setOptionInput] = useState("");

  const questionTypes = [
    { value: "text", label: "Short Text" },
    { value: "textarea", label: "Long Text (Textarea)" },
    { value: "radio", label: "Multiple Choice (Radio)" },
    { value: "checkbox", label: "Checkboxes" },
    { value: "file", label: "File Upload" },
    { value: "date", label: "Date Picker" }
  ];

  const initialValues = {
    questionType: question?.questionType || "text",
    order: question?.order || 1,
    isRequired: question?.isRequired !== undefined ? question.isRequired : true,
    questionText: question?.questionText || "",
    options: question?.options || []
  };

  const validationSchema = Yup.object({
    questionType: Yup.string().required("Question type is required"),
    order: Yup.number()
      .required("Order is required")
      .min(1, "Order must be at least 1")
      .integer("Order must be a whole number"),
    questionText: Yup.string()
      .required("Question text is required")
      .min(5, "Question must be at least 5 characters"),
    options: Yup.array().when("questionType", {
      is: (type) => type === "radio" || type === "checkbox",
      then: (schema) =>
        schema.min(2, "At least 2 options are required for this question type"),
      otherwise: (schema) => schema
    })
  });

  useEffect(() => {
    if (question?.options) {
      setOptions(question.options);
    } else {
      setOptions([]);
    }
    setOptionInput("");
  }, [question, open]);

  const handleAddOption = (setFieldValue) => {
    if (optionInput.trim()) {
      const newOptions = [...options, optionInput.trim()];
      setOptions(newOptions);
      if (setFieldValue) {
        setFieldValue("options", newOptions);
      }
      setOptionInput("");
    }
  };

  const handleRemoveOption = (index, setFieldValue) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
    if (setFieldValue) {
      setFieldValue("options", newOptions);
    }
  };

  const handleSubmit = (values) => {
    const questionData = {
      ...values,
      options: ["radio", "checkbox"].includes(values.questionType)
        ? options
        : []
    };
    onSave(questionData);
  };

  const handleClose = () => {
    setOptions([]);
    setOptionInput("");
    onClose();
  };

  const renderDynamicInput = (questionType, values, setFieldValue) => {
    switch (questionType) {
      case "text":
        return (
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Short Text Input Example
            </Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="User will enter short answer here"
              disabled
              sx={{ backgroundColor: "action.hover" }}
            />
          </Box>
        );

      case "textarea":
        return (
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Long Text Input Example
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="User will enter long answer here"
              disabled
              sx={{ backgroundColor: "action.hover" }}
            />
          </Box>
        );

      case "radio":
      case "checkbox":
        return (
          <Box>
            <TextFieldWrapper
              name="questionText"
              label="Question Text"
              fullWidth
            />

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" fontWeight={500} gutterBottom>
                Options
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Add option"
                  value={optionInput}
                  onChange={(e) => setOptionInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddOption(setFieldValue);
                    }
                  }}
                />
                <Button
                  variant="contained"
                  onClick={() => handleAddOption(setFieldValue)}
                  startIcon={<AddIcon />}
                  sx={{
                    backgroundImage: gradientPrimary,
                    color: "common.white",
                    minWidth: "100px"
                  }}
                >
                  Add
                </Button>
              </Stack>

              {options.length > 0 && (
                <List dense>
                  {options.map((option, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        mb: 1
                      }}
                    >
                      <ListItemText primary={option} />
                      <ListItemSecondaryAction>
                        <IconButton
                          edge="end"
                          onClick={() =>
                            handleRemoveOption(index, setFieldValue)
                          }
                          size="small"
                          color="error"
                        >
                          <DeleteOutlineIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              )}

              {options.length < 2 && (
                <Typography variant="caption" color="error">
                  At least 2 options are required
                </Typography>
              )}
            </Box>
          </Box>
        );

      case "file":
        return (
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              File Upload Input Example
            </Typography>
            <Box
              sx={{
                border: "2px dashed",
                borderColor: "divider",
                borderRadius: 1,
                p: 3,
                textAlign: "center",
                backgroundColor: "action.hover"
              }}
            >
              <Typography variant="body2" color="text.secondary">
                User will be able to upload a file here
              </Typography>
            </Box>
          </Box>
        );

      case "date":
        return (
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Date Input Example
            </Typography>
            <TextField
              fullWidth
              type="date"
              size="small"
              disabled
              sx={{ backgroundColor: "action.hover" }}
              InputLabelProps={{ shrink: true }}
            />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle
        sx={{
          backgroundImage: gradientPrimary,
          color: "common.white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <HelpOutlineIcon />
          <Typography variant="h6" fontWeight={700}>
            {question ? "Edit Question" : "Add Question"}
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          size="small"
          sx={{ color: "common.white" }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, setFieldValue }) => (
          <Form>
            <DialogContent sx={{ mt: 3 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Question Type - FIRST */}
                <SelectFieldWrapper
                  name="questionType"
                  label="Question Type"
                  options={questionTypes}
                  fullWidth
                />

                {/* Display Order - SECOND */}
                <TextFieldWrapper
                  name="order"
                  label="Display Order"
                  type="number"
                  fullWidth
                  helperText="The order in which this question will appear"
                />

                {/* Required Toggle - THIRD */}
                <Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={values.isRequired}
                        onChange={(e) =>
                          setFieldValue("isRequired", e.target.checked)
                        }
                        color="primary"
                      />
                    }
                    label={
                      <Typography variant="body2">Required Question</Typography>
                    }
                  />
                </Box>

                {/* Dynamic Input Section - FOURTH */}
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "action.hover",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "divider"
                  }}
                >
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Question Configuration
                  </Typography>

                  {/* For text and textarea, show example. For radio/checkbox, show question input */}
                  {!["radio", "checkbox"].includes(values.questionType) && (
                    <TextFieldWrapper
                      name="questionText"
                      label="Question Text"
                      fullWidth
                      multiline={values.questionType === "textarea"}
                      rows={values.questionType === "textarea" ? 3 : 1}
                      sx={{ mb: 2 }}
                    />
                  )}

                  {renderDynamicInput(
                    values.questionType,
                    values,
                    setFieldValue
                  )}
                </Box>
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
              <Button
                onClick={handleClose}
                variant="outlined"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={
                  isLoading ||
                  (["radio", "checkbox"].includes(values.questionType) &&
                    options.length < 2)
                }
                startIcon={isLoading ? <CircularProgress size={20} /> : null}
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "common.white",
                  "&:hover": {
                    filter: "brightness(0.95)"
                  }
                }}
              >
                {isLoading
                  ? "Saving..."
                  : question
                  ? "Update Question"
                  : "Add Question"}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default AddEditQuestionModal;
