import { Paper, Stack, Typography, Box } from "@mui/material";
import React from "react";

const StudentItemDetail = ({ title, detail, action }) => {
  return (
    <Stack
      component={Paper}
      width="100%"
      borderRadius={3}
      padding={2}
      spacing={1}
      sx={(theme) => ({ bgcolor: theme.palette.background, minHeight: 90 })}
    >
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Typography sx={{ fontWeight: "lighter" }}>{title}</Typography>
        {action}
      </Box>
      {detail && (
        <Typography fontWeight="bolder" fontSize={15}>
          {detail}
        </Typography>
      )}
    </Stack>
  );
};

export default StudentItemDetail;
