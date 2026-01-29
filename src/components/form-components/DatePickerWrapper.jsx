import React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { TextField } from "@mui/material";
import { useField } from "formik";

const DatePickerWrapper = ({ name, label, required, ...otherProps }) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (newValue) => {
    helpers.setValue(newValue);
  };

  const configDatePicker = {
    ...field,
    ...otherProps,
    label,
    value: field.value || null,
    onChange: handleChange,
    renderInput: (params) => (
      <TextField
        {...params}
        fullWidth
        required={required}
        error={meta.touched && Boolean(meta.error)}
        helperText={meta.touched && meta.error}
      />
    )
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        {...configDatePicker}
        slotProps={{
          textField: {
            fullWidth: true,
            required: required,
            error: meta.touched && Boolean(meta.error),
            helperText: meta.touched && meta.error
          }
        }}
      />
    </LocalizationProvider>
  );
};

export default DatePickerWrapper;
