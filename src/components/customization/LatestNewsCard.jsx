import { Button, Chip, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const LatestNewsCard = ({ title, description, color, chipLabel, date }) => {
  return (
    <Stack
      component={Paper}
      padding={2}
      borderRadius={4}
      spacing={2}
      sx={{ backgroundColor: "#FFFFFF", boxShadow: 2 }}
    >
      <Stack justifyContent="center" spacing={1}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack>
            <Typography
              variant="body1"
              fontWeight={600}
              sx={{ color: "primary.main" }}
            >
              {title}
            </Typography>

            <Typography
              variant="body2"
              fontWeight={600}
              color="textSecondary"
              sx={{ color: "primary.main" }}
            >
              {date}
            </Typography>
          </Stack>
          <Chip
            label={chipLabel}
            color={color}
            size="small"
            variant="outlined"
          />
        </Stack>
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ fontWeight: 500 }}
        >
          {description}
        </Typography>
        <Button endIcon={<ArrowForwardIcon />} sx={{ width: "fit-content", textTransform: "none" }}>
          Read More
        </Button>
      </Stack>
    </Stack>
  );
};

export default LatestNewsCard;
