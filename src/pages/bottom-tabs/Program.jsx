import { Stack, TextField, Tabs, Tab } from "@mui/material";
import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ProgramCard from "../../components/customization/ProgramCard";

// Replace programData with the provided data and add type mapping for tabs
const programData = [
  {
    id: "7b0ee8f9-86f5-4216-aa0b-75909b5b533e",
    title: "Learner Employment Grant",
    description:
      "The purpose of the Learner Employment Grant (LEG) is to incentivize employers to: place learners onto a learnership; and/or retain learners on the learnership for the required duration of the learnership. Only learners on learnerships registered at all National Qualifications Framework (NQF) levels that are linked to the FASSET top 10 scarce skills list are eligible for this grant.",
    duration: "12 Months",
    type: "Learnerships"
  },
  {
    id: "38bc7133-288e-41ef-9ff9-2375c7103d37",
    title: "Internship: Higher Education & Training",
    description:
      "Assist Learners who have completed NQF6/ 10 qualifications with work experience to enhance their employment prospects.",
    duration: "12 Months",
    type: "Internships"
  },
  {
    id: "37e09c4d-7d95-449f-a8a1-05cfbef411d7",
    title: "Internship: National Senior Certificate (NSC)",
    description: "National Senior Certificate (NSC)",
    duration: "18 Months",
    type: "Internships"
  },
  {
    id: "a676eeed-899b-44dd-b69b-486cb2ed2379",
    title: "Internship: National Certificate Vocational (NCV L4)",
    description:
      "Assist unemployed learners who have completed NCV L4 certificate with work experience and enhance their employment prospects.",
    duration: "12 Months",
    type: "Internships"
  },
  {
    id: "1189bf94-2bff-46b2-b3b1-7ff9fe2c7f1a",
    title:
      "Internship: Technical, Vocational, Education and Training Work-Based Learning (TVET WBE)",
    description:
      "Students from public TVET colleges are placed on a 18 months work based training as a compulsory requirement for the achievement of a National N Diploma after completion.",
    duration: "18 Months",
    type: "WBE"
  },
  {
    id: "43b702ce-b09e-4def-806c-92285a24be30",
    title: "Bursary: Higher Education and Training (HET) Bursary",
    description:
      "Bursaries are awarded to full-time students pursuing higher education qualifications associated with Scarce Skills in the Sector and national priorities.",
    duration: "12 Months",
    type: "Bursaries"
  },
  {
    id: "76493ee3-197d-4ac1-bfd6-cd5e4a0f5e19",
    title:
      "Bursary: Technical Vocational Education and Training (TVET) Bursary",
    description:
      "Unemployed learners are awarded bursaries to study towards a qualification in the Business Stream at a public TVET college.",
    duration: "12 Months",
    type: "Bursaries"
  },
  {
    id: "a226eb42-54af-416a-b6ef-25bcc9b8cdc5",
    title: "Bursary: Public TVET Lecturer Bursary",
    description:
      "TVET College lecturers are funded with bursaries or assisted in improving their knowledge to keep abreast with changes in the curriculum.",
    duration: "12 Months",
    type: "Bursaries"
  },
  {
    id: "504325ac-2abc-4967-a116-188050f56e52",
    title: "Skill Programme: Academic Support Programme",
    description:
      "The programme is aimed at assisting at-risk learners pursuing higher education qualifications associated with Scarce Skills in the Sector.",
    duration: "12 Months",
    type: "Skills"
  },
  {
    id: "34894b69-dfd4-438b-bfab-13d895d1f7f2",
    title: "Skill Programme: Lifelong Learning Skills Programmes",
    description:
      "Skills programmes are conducted through the Lifelong learning programmes for employed learners in the sector.",
    duration: "12 Months",
    type: "Skills"
  },
  {
    id: "24f72de7-3dc1-40e0-9bc0-f9b93afd6f32",
    title: "Skill Programme: Community Education and Training (CET) Programme",
    description:
      "CETs assist unemployed learners in obtaining knowledge and skills that contribute to their ability to become economically active.",
    duration: "12 Months",
    type: "Skills"
  },
  {
    id: "7a52e900-33f9-4312-b41c-455d887c6040",
    title: "Skill Programme: Trade Unions",
    description:
      "Skills Programme initiatives are attended by members of Trade Unions associated with the FASSET Sector.",
    duration: "12 Motnhs",
    type: "Skills"
  },
  {
    id: "1d7581f5-9fe6-4e42-96f8-65c9e99cfcf5",
    title: "Skill Programme: Public Sector Grant",
    description:
      "Unemployed learners enter an internship via Public Sector Non-PIVOTAL. Public Sector Employers in the FASSET Sector apply for a Placement Grant for learners on non-PIVOTAL workplace-based programmes: Internships",
    duration: "12 Motnhs",
    type: "Internships"
  },
  {
    id: "9d77774f-3293-4b4f-b46b-23b4d04ffa7e",
    title: "Skill Programme: Employed Skills Programme",
    description:
      "Employed learners are assisted with skills programme to aid their performance at the workplace.",
    duration: "12 Motnhs",
    type: "Skills"
  },
  {
    id: "3f24b1ec-b4e2-4871-b664-f29bc792819b",
    title: "Skill Programme: Employed Professional Body Programme",
    description:
      "Learners are funded on entering either a pivotal or non-pivotal programme. Professional Body (PIVOTAL), assists learners in completing professional body qualifications or attaining professional designations associated with Scarce Skills in the Sector.",
    duration: "12 Motnhs",
    type: "Skills"
  },
  {
    id: "b6d67c64-c689-4f07-a4ef-d12867178412",
    title: "Skill Programme: Black Females Management Development Programmes",
    description:
      "Black females are assisted in developing leadership capacity through enrolment in leadership programmes.",
    duration: "12 Motnhs",
    type: "Skills"
  },
  {
    id: "500b39b1-6f78-4e4d-b845-6f7e1d4bf9f9",
    title:
      "Skill Programme: Mathematics, Accounting or English Support Programme (Grade 8-12) (Non-PIVOTAL)",
    description:
      "FASSET funds learners to enroll in extra lessons in Maths, Accounting and English to improve University entrance and attract learner enrolment, to study priority qualifications in the sector.",
    duration: "12 Motnhs",
    type: "Skills"
  },
  {
    id: "a671d1d2-f1b2-4906-a1fd-d64726cce58e",
    title: "Skill Programme: Tools of Trade",
    description:
      "Learners are provided with tools of trade to assist with their studies and skills required for practical learning.",
    duration: "12 Motnhs",
    type: "Skills"
  }
];

const tabTypes = [
  { label: "All", value: "All" },
  { label: "Bursaries", value: "Bursaries" },
  { label: "Learnerships", value: "Learnerships" },
  { label: "Internships", value: "Internships" },
  { label: "WBE", value: "WBE" },
  { label: "Skills Programmes", value: "Skills" }
];

const Program = () => {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Stack mt={8} paddingY={2} paddingX={{ md: 50, xs: 2 }} spacing={2}>
      <TextField
        name="searchProgram"
        label="Search Program"
        variant="outlined"
        placeholder="Search for a program..."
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
              opacity: 0.9
            }
          }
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
            gap: 1.5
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
            transition: "background 0.3s, color 0.3s"
          },
          "& .Mui-selected": {
            background:
              "linear-gradient(135deg, #0f2a6b 0%, #163683 40%, #1ccaff 100%)",
            color: "#fff !important",
            padding: "0 16px"
          }
        }}
        TabIndicatorProps={{ style: { display: "none" } }}
      >
        {tabTypes.map((tabType, idx) => (
          <Tab key={tabType.value} label={tabType.label} />
        ))}
      </Tabs>
      {/* Show content for each tab */}
      <Stack spacing={2} mt={2}>
        {programData
          .filter(
            (item) =>
              (tab === 0 || item.type === tabTypes[tab].value) &&
              (!search ||
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase()))
          )
          .map((item, idx) => (
            <ProgramCard
              key={item.id}
              title={item.title}
              description={item.description}
              duration={item.duration}
              chipLabel={item.type}
              color={
                item.type === "Bursaries"
                  ? "primary"
                  : item.type === "Learnerships"
                  ? "secondary"
                  : item.type === "Internships"
                  ? "success"
                  : item.type === "WBE"
                  ? "info"
                  : "warning"
              }
              onReadMore={() => alert(`Read more about: ${item.title}`)}
            />
          ))}
      </Stack>
    </Stack>
  );
};

export default Program;
