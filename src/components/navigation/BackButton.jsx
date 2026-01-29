import React from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { Typography, Box } from "@mui/material";
import { gradientPrimary } from "../../theme";

const BackButton = ({ text = "Back" }) => {
  const navigate = useNavigate();
  return (
    <Box
      display="flex"
      alignItems="center"
      sx={{
        cursor: "pointer",
        width: "90%",
        mb: 2,
        mt: { xs: 2, md: 4 },
        ml: { xs: 1, md: 2 }
      }}
      onClick={() => navigate(-1)}
    >
      <ArrowBackIcon
        sx={{
          mr: 1,
          background: "primary.main"
        }}
      />
      <Typography
        fontWeight={500}
        fontSize={16}
        sx={{
          background: gradientPrimary,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

export default BackButton;
