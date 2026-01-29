import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";
import { gradientPrimary } from "../../../theme";

const UsersFilterModal = ({
  open,
  onClose,
  onApply,
  title = "Filters",
  initialValues
}) => {
  const [status, setStatus] = useState("all");

  useEffect(() => {
    setStatus(initialValues?.status ?? "all");
  }, [initialValues, open]);

  const handleApply = () => {
    onApply?.({ status });
    onClose?.();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 700 }}>{title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="status-label">Status</InputLabel>
            <Select
              labelId="status-label"
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleApply}
          sx={{ backgroundImage: gradientPrimary, color: "#fff" }}
        >
          Apply
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UsersFilterModal;


