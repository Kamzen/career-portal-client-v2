import { Button, Chip, Paper, Stack, Typography } from "@mui/material";
import React from "react";

const ProgramCard = ({ title, description, duration, color, chipLabel, onReadMore }) => {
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
          <Typography
            variant="body1"
            fontWeight={600}
            sx={{ color: "primary.main" }}
          >
            {title}
          </Typography>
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
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" fontWeight={600}>
            Program Duration:
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {duration}
          </Typography>
        </Stack>
        <Button
          variant="text"
          color={color || "primary"}
          size="small"
          sx={{ mt: 1, alignSelf: 'flex-end' }}
          onClick={onReadMore}
        >
          Read More
        </Button>
      </Stack>
    </Stack>
  );
};

export default ProgramCard;
