import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import { themeLight } from "../theme";
import StudentsHome from "../components/StudentsHome";

const StudentHome = () => {
  return (
    <ThemeProvider theme={themeLight}>
      <StudentsHome />
    </ThemeProvider>
  );
};

export default StudentHome;