import {
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import blueLogo from "../images/blueLogo-transparentBg.png";
import whiteLogo from "../images/whiteLogo-bgwhite.png";
import React from "react";

const Policy = () => {
  const theme = useTheme();
  const popi = [
    "I hereby give my consent to FASSET to collect, process and distribute my personal information where FASSET is legally required to do so.",
    "I understand my right to privacy and the right to have my personal information processed in accordance with the conditions for the lawful processing of personal information.",
    "I acknowledge that I understand the purposes for which my personal information is required and for which it will be used.",
    "I hereby consent that I understand that third parties will have access to my personal information, and I hereby consent to FASSET sharing my personal information strictly for reporting to the relevant Executive Authority.",
    "I understand that, should I refuse to provide FASSET with the required consent and/ or information, the FASSET will be unable to assist me with recruitment requirements for the learnership.",
    "I understand further that all my personal information which I provide to FASSET will be held and/ or stored securely for the purpose for which it was collected.",
    "I declare that all my personal information supplied to the Services for the purposes of recruitment for the learnership and related legal and operational reasons is accurate, up to date, is not misleading and that it is complete in all respects.",
    "I undertake to immediately advise FASSET of any changes to my Personal Information should any of these details change."
  ];

  return (
    <Stack
      spacing={2}
      mt={8.5}
      paddingX={{ xs: 2, md: 20 }}
      paddingY={4}
      alignItems="center"
      sx={{
        minHeight: "100vh",
        background: "none", // Remove the gradient background from the whole screen
        position: "relative"
      }}
    >
      <img
        src={theme.palette.mode === "dark" ? whiteLogo : blueLogo}
        alt="FASSET Logo"
        height={120}
        width={120}
        style={{
          borderRadius: 20,
          boxShadow: "0 4px 24px 0 rgba(22,54,131,0.10)",
          background: "#fff",
          padding: 8
        }}
      />
      <Typography
        fontWeight="bolder"
        fontSize={{ xs: 18, md: 34 }}
        textAlign="center"
        sx={{
          background: "linear-gradient(90deg, #163683 40%, #1ccaff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          mb: 1
        }}
      >
        CONSENT TO PROCESS PERSONAL INFORMATION IN TERMS OF THE PROTECTION OF INFORMATION ACT, 4 OF 2013 (POPI)
      </Typography>
      <Typography
        fontSize={{ xs: 14, md: 18 }}
        color="#163683"
        textAlign="center"
        sx={{ mb: 2, fontWeight: 500 }}
      >
        Please read and accept the following POPI policy to continue using our services. Your privacy and data security are important to us.
      </Typography>
      <Stack spacing={2} sx={{ width: { xs: "100%", md: "80%" } }}>
        {popi.map((p, i) => (
          <List
            key={i}
            sx={{
              borderRadius: 4,
              boxShadow: "0 2px 12px 0 rgba(22,54,131,0.08)",
              border: 0,
              mb: 1,
              px: { xs: 1, md: 3 },
              py: { xs: 0.5, md: 2 },
              display: "flex",
              alignItems: "center",
              transition: "box-shadow 0.2s",
              background: "none"
            }}
          >
            <ListItem disableGutters sx={{ alignItems: "flex-start" }}>
              <Typography
                fontWeight="bolder"
                sx={{ fontSize: 16, minWidth: 28, color: "inherit" }}
              >
                {i + 1}.
              </Typography>
              <ListItemText
                primary={p}
                primaryTypographyProps={{
                  fontSize: { xs: 14, md: 18 },
                  color: "#163683",
                  fontWeight: 500,
                  sx: { ml: 2 }
                }}
              />
            </ListItem>
          </List>
        ))}
      </Stack>
      <Typography
        variant="caption"
        color="#1ccaff"
        sx={{ mt: 4, fontWeight: 600, letterSpacing: 1 }}
      >
        © {new Date().getFullYear()} FASSET. All rights reserved.
      </Typography>
    </Stack>
  );
};

export default Policy;
