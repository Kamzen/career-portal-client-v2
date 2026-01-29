import { Button, Stack, Typography } from "@mui/material";
import React from "react";
import { gradientPrimary } from "../../theme";

const CustomHeader = () => {
  return (
    <Stack
      sx={{
        backgroundImage: gradientPrimary,
        minHeight: 100,
        borderRadius: 4
      }}
      padding={2}
      spacing={2}
    >
      <Typography
        sx={{
          color: "#FFFFFF",
          letterSpacing: 2,
          fontWeight: 'bolder',
          fontSize: 17,
        }}
      >
        Welcome to FASSET Atang
      </Typography>
      <Typography sx={{ color: "#FFFFFF" }}>
        Access quality education and training opportunities designed to enhance
        your skill.
      </Typography>
      <Button
        color="warning"
        variant="outlined"
        sx={{
          width: "fit-content",
        }}
      >
        Explore Programs
      </Button>
    </Stack>
  );
};

export default CustomHeader;
