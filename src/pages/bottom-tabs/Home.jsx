import { Button, IconButton, Stack, Typography } from "@mui/material";
import React from "react";
import CustomHeader from "../../components/customization/CustomHeader";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import ImportContactsIcon from "@mui/icons-material/ImportContacts";
import ProgramCard from "../../components/customization/ProgramCard";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LatestNewsCard from "../../components/customization/LatestNewsCard";
import LandingImage from "../../images/thumbnail_PORTAL ARTWORK.001.jpg";
import SubjectIcon from "@mui/icons-material/Subject";
import { gradientPrimary, gradientSecondary } from "../../theme";
import LoginIcon from "@mui/icons-material/Login";
import { useNavigate } from "react-router-dom";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";

const Home = () => {
  const navigate = useNavigate();

  const programs = [
    {
      title: "Learner Employment Grant",
      description:
        "The purpose of the Learner Employment Grant (LEG) is to incentivize employers to: place learners onto a learnership; and/or retain learners on the learnership for the required duration of the learnership. Only learners on learnerships registered at all National Qualifications Framework (NQF) levels that are linked to the FASSET top 10 scarce skills list are eligible for this grant.",
      duration: "12 months",
      color: "secondary",
      chipLabel: "Popular"
    },
    {
      title: "Internship: Higher Education & Training",
      description:
        "Assist Learners who have completed NQF6/ 10 qualifications with work experience to enhance their employment prospects.",
      duration: "12 months",
      color: "success",
      chipLabel: "New"
    }
  ];

  const latestNews = [
    {
      title: "New Bursary Applications Open",
      description:
        "Applications for the 2025/2026 academic year are now open for all qualifying students.",
      color: "warning",
      chipLabel: "News",
      date: "May, 22, 2025"
    },
    {
      title: "Skills Development Workshop",
      description:
        "Join our upcoming workshop on emerging technologies in the workplace.",
      color: "primary",
      chipLabel: "Event"
    }
  ];

  return (
    <Stack
      mt={8}
      paddingY={2}
      paddingX={{ md: 50, xs: 2 }}
      spacing={2}
      bgcolor={"#FFFFFF"}
    >
      <CustomHeader />

      {/* If user is not signed in use this */}

      <Stack
        spacing={2}
        width={{ md: "50%", xs: "100%" }}
        // component={Paper}
        padding={2}
        borderRadius={4}
      >
        <Typography
          //   fontSize={20}
          sx={{
            background: "linear-gradient(135deg, #163683 30%, #1ccaff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            letterSpacing: 1,
            fontSize: 17
          }}
        >
          Welcome to FASSET Atang App
        </Typography>
        <Typography textAlign="justify">
          Welcome to the FASSET Learner Portal. Your gateway to the oasis of
          opportunities in the Finance and Accounting Sector. The purpose of
          this portal is to assist young people with information of career paths
          that are available in the financial sector.
        </Typography>

        <img
          src={LandingImage}
          alt=""
          width="100%"
          style={{ maxHeight: "40%" }}
        />

        <Typography>
          If you are interested in learning more about how FASSET can help you
          achieve more in your career, please register and complete your
          profile.
        </Typography>
        <Stack spacing={2} direction="row">
          <Button
            variant="contained"
            color="primary"
            endIcon={<LoginIcon />}
            sx={{
              fontWeight: "bolder",
              backgroundImage: gradientPrimary,
              flex: 1
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

          <Button
            // variant="outlined"
            // color="secondary"
            endIcon={<AppRegistrationIcon />}
            sx={{
              fontWeight: "bolder",
              backgroundImage: gradientSecondary,
              color: "#FFFFFF",
              flex: 1
            }}
            onClick={() => navigate("/register")}
          >
            Register
          </Button>
        </Stack>
      </Stack>

      <Stack direction="row" spacing={2} alignItems="center">
        <IconButton sx={{ backgroundColor: "#F5F5F5" }}>
          <ImportContactsIcon color="secondary" fontSize="large" />
        </IconButton>
        <Typography
          sx={{
            background:
              "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
            fontWeight: "bolder",
            letterSpacing: 2,
            fontSize: 17
          }}
        >
          Featured Programs
        </Typography>
      </Stack>
      {programs.map((program, index) => (
        <ProgramCard
          key={index}
          title={program.title}
          description={program.description}
          duration={program.duration}
          color={program.color}
          chipLabel={program.chipLabel}
        />
      ))}

      <Stack direction="row" alignItems="center" justifyContent="end">
        <Button endIcon={<ArrowForwardIcon />} sx={{ textTransform: "none" }}>
          See More
        </Button>
      </Stack>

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
            fontWeight: "bolder"
          }}
        >
          Career Guide
        </Typography>
        <Typography sx={{ color: "#FFFFFF" }}>
          Click on "View Career Guide" to learn more about FASSET Scarce and
          critical Occupations and our funded programmes.
        </Typography>
        <Button
          color="warning"
          variant="outlined"
          sx={{
            width: "fit-content",
            fontWeight: "bolder"
          }}
          onClick={() => {
            window.open(
              "https://mogulcollective.com/next-big-thing-language/",
              "_blank"
            );
          }}
        >
          View Career Guide
        </Button>
      </Stack>

      {/* Latest News */}

      <Stack direction="row" spacing={2} alignItems="center">
        <IconButton sx={{ backgroundColor: "#F5F5F5" }}>
          <NewspaperIcon color="warning" fontSize="large" />
        </IconButton>
        <Typography
          sx={{
            background:
              "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
            fontWeight: "bolder",
            letterSpacing: 2,
            fontSize: 17
          }}
        >
          Latest News
        </Typography>
      </Stack>
      {latestNews.map((latestNews, index) => (
        <LatestNewsCard
          key={index}
          title={latestNews.title}
          description={latestNews.description}
          color={latestNews.color}
          chipLabel={latestNews.chipLabel}
          date={latestNews.date}
        />
      ))}

      <Stack direction="row" alignItems="center" justifyContent="end">
        <Button endIcon={<ArrowForwardIcon />}>See More</Button>
      </Stack>

      {/* Subject Chosser */}

      <Stack direction="row" spacing={2} alignItems="center">
        <IconButton sx={{ backgroundColor: "#F5F5F5" }}>
          <SubjectIcon color="info" fontSize="large" />
        </IconButton>
        <Typography
          sx={{
            background:
              "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
            fontWeight: "bolder",
            letterSpacing: 2,
            fontSize: 17
          }}
        >
          Subject Chooser
        </Typography>
      </Stack>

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
            fontWeight: "bolder"
          }}
        >
          Need assistance choosing a career path?
        </Typography>
        <Typography sx={{ color: "#FFFFFF" }}>
          The Subject Chooser will assist you to identify the careers that you
          can do with the school subjects that you choose.
        </Typography>
        <Button
          color="secondary"
          variant="outlined"
          sx={{
            width: "fit-content",
            fontWeight: "bolder"
          }}
        >
          Subject Chooser
        </Button>
      </Stack>
    </Stack>
  );
};

export default Home;
