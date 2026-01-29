import React from "react";
import { Stack, Typography, Paper, Button, Avatar, Chip } from "@mui/material";
import { gradientPrimary } from "../../theme";
import EditLearnerBasicInformation from "../../components/modals/EditLearnerBasicInformation";
import EditAddressInforModal from "../../components/modals/AddressInforModal";
import AddEducationModal from "../../components/modals/AddEducationModal";
import TertiaryEducationModal from "../../components/modals/TertiaryEducationModal";
import ProfessionalsSkillsModal from "../../components/modals/ProfessionalSkillsModal";
import CertificateAndTrainingModal from "../../components/modals/CertificateAndTrainingModal";
import AddEditAttachmentModal from "../../components/modals/AddEditAttachmentModal";

// Dummy user data for illustration
const user = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@email.com",
  cellphone: "0821234567",
  idNumber: "9001015800081",
  race: "Black",
  disability: "No",
  careerStatus: "Student",
  address: {
    line1: "123 Main St",
    line2: "",
    city: "Johannesburg",
    province: "Gauteng",
    postalCode: "2000",
    country: "South Africa"
  },
  basicEducation: {
    school: "ABC High School",
    year: "2018",
    result: "Bachelor"
  },
  tertiaryEducation: {
    institution: "University of Example",
    degree: "BSc Computer Science",
    year: "2022"
  },
  professionalSkills: [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "SQL",
    "AWS"
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      year: "2023",
      attachment: "aws-certificate.pdf"
    },
    {
      name: "Google Data Analytics",
      year: "2022",
      attachment: "google-cert.pdf"
    },
    { name: "Azure Fundamentals", year: "2021", attachment: "azure-cert.pdf" },
    { name: "Scrum Master", year: "2020", attachment: "scrum-cert.pdf" },
    { name: "ITIL Foundation", year: "2019", attachment: "itil-cert.pdf" }
  ],
  attachments: [
    { name: "ID Document", file: "id.pdf" },
    { name: "Matric Certificate", file: "matric.pdf" }
  ],
  profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
  courses: 8,
  yearsOfExperience: 3
};

const InfoRow = ({ label, value }) => (
  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
    <Typography variant="body2" color="text.secondary" sx={{ minWidth: 120 }}>
      {label}:
    </Typography>
    <Typography variant="body1" fontWeight={500}>
      {value || "-"}
    </Typography>
  </Stack>
);

const StatCard = ({ label, value, color, noBackground }) => (
  <Paper
    elevation={2}
    sx={{
      px: 3,
      py: 2,
      borderRadius: 2,
      // minWidth: 120,
      textAlign: "center",
      background: noBackground
        ? "none"
        : color || "linear-gradient(135deg, #1976d2 30%, #64b5f6 90%)",
      color: noBackground ? "inherit" : "#fff",
      boxShadow: noBackground ? 0 : undefined,
      border: noBackground ? "1px solid #e0e0e0" : "none"
    }}
  >
    <Typography variant="h5" fontWeight={700}>
      {value}
    </Typography>
    <Typography variant="body2" fontWeight={500}>
      {label}
    </Typography>
  </Paper>
);

const SectionCard = ({ title, children, action }) => (
  <Paper
    elevation={3}
    sx={{ p: 3, borderRadius: 3, mb: 3, position: "relative" }}
  >
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{ mb: 2 }}
    >
      <Typography variant="h6" fontWeight={700} sx={{ color: "primary.main" }}>
        {title}
      </Typography>
      {action}
    </Stack>
    {children}
  </Paper>
);

const Profile = () => {
  const [openBasicInfo, setOpenBasicInfo] = React.useState(false);
  const [openAddress, setOpenAddress] = React.useState(false);
  const [openBasicEdu, setOpenBasicEdu] = React.useState(false);
  const [openTertiaryEdu, setOpenTertiaryEdu] = React.useState(false);
  const [openSkills, setOpenSkills] = React.useState(false);
  const [openCerts, setOpenCerts] = React.useState(false);
  const [openAttachments, setOpenAttachments] = React.useState(false);

  return (
    <Stack mt={8} spacing={2}>
      {/* Profile Header */}
      <Stack
        spacing={1}
        alignItems="center"
        direction="column"
        sx={{
          width: "100%",
          borderRadius: 0,
          mb: 2,
          p: 2,
          backgroundImage: gradientPrimary,
          color: "#fff",
        }}
      >
        <Avatar
          // src={user.profilePic}
          alt={user.firstName}
          sx={{
            width: 110,
            height: 110,
            border: "4px solid #fff",
            boxShadow: 3,
            mt: 4,
            mb: 1,
            backgroundImage: gradientPrimary
          }}
        >
          <Typography variant="h4">TM</Typography>
        </Avatar>
        <Typography variant="h5" fontWeight={700} sx={{ letterSpacing: 1 }}>
          {user.firstName} {user.lastName}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          {user.email}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mb: 3 }}>
          {user.careerStatus}
        </Typography>
      </Stack>
      {/* Stat Cards Row */}
      <Stack direction="row" spacing={2} justifyContent="space-between" paddingX={2}>
        <StatCard label="Courses" value={user.courses} noBackground />
        <StatCard
          label="Certificates"
          value={user.certifications.length}
          color="linear-gradient(135deg, #f7971e 30%, #ffd200 90%)"
        />
        <StatCard
          label="Years Exp."
          value={user.yearsOfExperience}
          color="linear-gradient(135deg, #e53935 30%, #e35d5b 90%)"
        />
      </Stack>
      {/* Profile Details */}
      <Stack spacing={2} sx={{ px: 2 }}>
        <SectionCard
          title="Basic Information"
          action={
            <>
              <EditLearnerBasicInformation
                open={openBasicInfo}
                onClose={() => setOpenBasicInfo(false)}
              />
            </>
          }
        >
          <InfoRow label="First Name" value={user.firstName} />
          <InfoRow label="Last Name" value={user.lastName} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Cellphone" value={user.cellphone} />
          <InfoRow label="ID Number" value={user.idNumber} />
          <InfoRow label="Race" value={user.race} />
          <InfoRow label="Disability" value={user.disability} />
          <InfoRow label="Career Status" value={user.careerStatus} />
        </SectionCard>
        <SectionCard
          title="Address Information"
          action={
            <>
              <EditAddressInforModal
                open={openAddress}
                onClose={() => setOpenAddress(false)}
              />
            </>
          }
        >
          <InfoRow label="Address Line 1" value={user.address.line1} />
          <InfoRow label="Address Line 2" value={user.address.line2} />
          <InfoRow label="City" value={user.address.city} />
          <InfoRow label="Province" value={user.address.province} />
          <InfoRow label="Postal Code" value={user.address.postalCode} />
          <InfoRow label="Country" value={user.address.country} />
        </SectionCard>
        <SectionCard
          title="Basic Education"
          action={
            <>
              <AddEducationModal
                open={openBasicEdu}
                onClose={() => setOpenBasicEdu(false)}
              />
            </>
          }
        >
          <InfoRow label="School" value={user.basicEducation.school} />
          <InfoRow label="Year" value={user.basicEducation.year} />
          <InfoRow label="Result" value={user.basicEducation.result} />
        </SectionCard>
        <SectionCard
          title="Tertiary Education"
          action={
            <>
              <TertiaryEducationModal
                open={openTertiaryEdu}
                onClose={() => setOpenTertiaryEdu(false)}
              />
            </>
          }
        >
          <InfoRow
            label="Institution"
            value={user.tertiaryEducation.institution}
          />
          <InfoRow label="Degree" value={user.tertiaryEducation.degree} />
          <InfoRow label="Year" value={user.tertiaryEducation.year} />
        </SectionCard>
        <SectionCard
          title="Professional Skills"
          action={
            <>
              <ProfessionalsSkillsModal
                open={openSkills}
                onClose={() => setOpenSkills(false)}
              />
            </>
          }
        >
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {user.professionalSkills.map((skill, idx) => (
              <Chip
                key={idx}
                label={skill}
                color="primary"
                variant="outlined"
                sx={{ mb: 1 }}
              />
            ))}
          </Stack>
        </SectionCard>
        <SectionCard
          title="Certifications & Training"
          action={
            <>
              <CertificateAndTrainingModal
                open={openCerts}
                onClose={() => setOpenCerts(false)}
              />
            </>
          }
        >
          {user.certifications.map((cert, idx) => (
            <Stack
              key={idx}
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography variant="body1">
                {cert.name} ({cert.year})
              </Typography>
              <Button
                size="small"
                variant="text"
                onClick={() => alert("View Attachment")}
              >
                View Attachment
              </Button>
            </Stack>
          ))}
        </SectionCard>
        <SectionCard
          title="Attachments"
          action={
            <>
              <AddEditAttachmentModal
                open={openAttachments}
                onClose={() => setOpenAttachments(false)}
              />
            </>
          }
        >
          {user.attachments.map((att, idx) => (
            <Stack
              key={idx}
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Typography variant="body1">{att.name}</Typography>
              <Button
                size="small"
                variant="text"
                onClick={() => alert("Download Attachment")}
              >
                Download
              </Button>
            </Stack>
          ))}
        </SectionCard>

        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="error"
            fullWidth
            sx={{ fontWeight: 700, fontSize: 16 }}
            onClick={() => alert("Delete Account")}
          >
            Delete Account
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Profile;
