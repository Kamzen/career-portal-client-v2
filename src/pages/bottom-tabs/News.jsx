import { Stack, TextField, Tabs, Tab } from "@mui/material";
import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ProgramCard from "../../components/customization/ProgramCard";

const newsData = [
  {
    id: "1",
    title: "FASSET Launches New Bursary Program",
    description:
      "FASSET has announced a new bursary program for 2025 to support students in the finance sector.",
    duration: "2025",
    type: "Announcements",
  },
  {
    id: "2",
    title: "Upcoming Skills Workshop",
    description:
      "A workshop on lifelong learning skills will be held in June 2025 for all registered learners.",
    duration: "June 2025",
    type: "Events",
  },
  {
    id: "3",
    title: "Sector News: Employment Trends",
    description:
      "Recent reports show a positive trend in employment for graduates in the sector.",
    duration: "May 2025",
    type: "News",
  },
  {
    id: "4",
    title: "Important: Application Deadlines",
    description:
      "Deadlines for bursary and internship applications are approaching. Submit before July 2025.",
    duration: "July 2025",
    type: "Announcements",
  },
  {
    id: "5",
    title: "Annual FASSET Conference",
    description:
      "Join the annual FASSET conference to network and learn about new opportunities.",
    duration: "August 2025",
    type: "Events",
  },
  {
    id: "6",
    title: "Finance Sector News Update",
    description:
      "The finance sector is evolving with new digital trends and opportunities.",
    duration: "May 2025",
    type: "News",
  },
];

const tabTypes = [
  { label: "All", value: "All" },
  { label: "News", value: "News" },
  { label: "Announcements", value: "Announcements" },
  { label: "Events", value: "Events" },
];

const News = () => {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Stack mt={8} paddingY={2} paddingX={{ md: 50, xs: 2 }} spacing={2}>
      <TextField
        name="searchNews"
        label="Search News"
        variant="outlined"
        placeholder="Search for news..."
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: <SearchIcon />,
          sx: {
            "& input::placeholder": {
              background:
                "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
              fontWeight: "bolder",
              letterSpacing: 1,
              opacity: 0.9,
            },
          },
        }}
      />
      <Tabs
        value={tab}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
        centered={false}
        sx={{
          backgroundColor: "#F5F5F5",
          borderRadius: 2,
          minHeight: 36,
          px: 0,
          "& .MuiTabs-flexContainer": {
            minHeight: 36,
            padding: 0,
            gap: 1.5,
          },
          "& .MuiTab-root": {
            minHeight: 36,
            height: 32,
            borderRadius: 2,
            px: 0,
            mx: 0,
            minWidth: "unset",
            fontWeight: "bold",
            color: "#0f2a6b",
            transition: "background 0.3s, color 0.3s",
          },
          "& .Mui-selected": {
            background:
              "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
            color: "#fff !important",
            padding: "0 16px",
          },
        }}
        TabIndicatorProps={{ style: { display: "none" } }}
      >
        {tabTypes.map((tabType, idx) => (
          <Tab key={tabType.value} label={tabType.label} />
        ))}
      </Tabs>
      {/* Show content for each tab */}
      <Stack spacing={2} mt={2}>
        {newsData
          .filter(
            (item) =>
              (tab === 0 || item.type === tabTypes[tab].value) &&
              (!search ||
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase()))
          )
          .map((item) => (
            <ProgramCard
              key={item.id}
              title={item.title}
              description={item.description}
              duration={item.duration}
              chipLabel={item.type}
              color={
                item.type === "News"
                  ? "primary"
                  : item.type === "Announcements"
                  ? "info"
                  : item.type === "Events"
                  ? "secondary"
                  : "warning"
              }
              onReadMore={() => alert(`Read more about: ${item.title}`)}
            />
          ))}
      </Stack>
    </Stack>
  );
};

export default News;