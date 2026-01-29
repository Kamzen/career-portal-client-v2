import React from "react";
import StudentsHome from "../components/StudentsHome";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import AdminHome from "../components/admin/AdminHome";
// import { Navigate } from "react-router-dom";
import { Stack } from "@mui/material";

const Dashboard = () => {
  const { data } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }

    // staleTime: 1000 * 60 * 60 * 24
  });

  console.log(data);
  switch (data?.userType) {
    case "admin":
      return <AdminHome />;
    case "student":
      return <StudentsHome />;
    default:
      return (
        <Stack height={500} bgcolor="red" justifyContent="center" mt={10}>
          Dashboard loaded
        </Stack>
      );
  }
};

export default Dashboard;
