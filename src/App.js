import "./App.css";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import Navigation from "./components/navigation/Navigation";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation
} from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import { themeDark, themeLight } from "./theme";
import { CssBaseline } from "@mui/material";
import { useState, useMemo } from "react";
import LoginUser from "./pages/auth/LoginUser";
import RegisterUser from "./pages/auth/RegisterUser";
import RegisterStudent from "./pages/auth/RegisterStudent";
import RegisterEmployer from "./pages/auth/RegisterEmployer";
import VerifyEmail from "./pages/auth/VerifyEmail";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import PrivateRoute from "./components/PrivateRoute";
import Users from "./components/admin/user-management/Users";
import Modules from "./components/admin/user-management/Modules";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import UpdateInfo from "./pages/auth/UpdateInfo";
import Policy from "./pages/Policy";
import AccountDeleteGuide from "./pages/AccountDeleteGuide";
import Home from "./pages/bottom-tabs/Home";
import Profile from "./pages/user/Profile";
import Program from "./pages/bottom-tabs/Program";
import CareerQuiz from "./pages/bottom-tabs/CareerQuiz";
import News from "./pages/bottom-tabs/News";
import LearnerDetails from "./pages/user/LearnerDetails";
import Dashboard from "./pages/user/Dashboard";
import Learners from "./pages/user/Learners";
import Employers from "./pages/user/Employers";
import EmployerDetail from "./pages/user/EmployerDetail";
import ProgrammeWindow from "./pages/user/ProgrammeWindow";
import ProgrammeWindowDetail from "./pages/user/ProgrammeWindowDetail";
import ViewApplications from "./pages/user/ViewApplications";
import ViewApplicant from "./pages/user/ViewApplicant";
import Programmes from "./pages/user/Programmes";
import UserManagement from "./pages/user/UserManagement";
import Reports from "./pages/user/Reports";
import Notifications from "./pages/user/Notifications";
import Index from "./pages/Index";
import SubjectChooser from "./pages/SubjectChooser";
import APSCalculator from "./pages/APSCalculator";
import StudentHome from "./pages/StudentHome";
import AdminHomePage from "./pages/AdminHome";
import NotificationPage from "./pages/NotificationPage";
import OpenProgrammes from "./pages/OpenProgrammes";
import ProgrammeApplication from "./pages/ProgrammeApplication";
import LearnerInformation from "./components/LearnerInformation";
// import Settings from "./pages/user/Settings";

const AppRoutes = ({ themeMode, setThemeMode }) => {
  const location = useLocation();
  const forceLight = useMemo(
    () =>
      location.pathname.startsWith("/student-home") ||
      location.pathname === "/subject-chooser" ||
      location.pathname === "/aps-calculator" ||
      location.pathname === "/career-quiz" ||
      location.pathname.startsWith("/programme-application"),
    [location.pathname]
  );

  const appliedTheme = forceLight
    ? themeLight
    : themeMode
      ? themeLight
      : themeDark;

  return (
    <ThemeProvider theme={appliedTheme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/updateInfo" element={<UpdateInfo />} />
        <Route
          path="/"
          element={
            <Navigation setThemeMode={setThemeMode} currentTheme={themeMode} />
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<LoginUser />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/register" element={<RegisterUser />}>
            <Route index element={<RegisterStudent />} />
            <Route path="student" element={<RegisterStudent />} />
            <Route path="employer" element={<RegisterEmployer />} />
          </Route>
          <Route path="/subject-chooser" element={<SubjectChooser />} />
          <Route path="/aps-calculator" element={<APSCalculator />} />
          <Route path="/career-quiz" element={<CareerQuiz />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route
            path="/resetPassword/:resetToken"
            element={<ResetPassword />}
          />

          <Route path="/policy" element={<Policy />} />
          <Route path="/accountDeteleGuide" element={<AccountDeleteGuide />} />
          <Route path="/" element={<PrivateRoute />}>
            {/* Learner Routes */}
            <Route path="/student-home" element={<StudentHome />}>
              <Route index element={<LearnerInformation />} />
              <Route path="open-programmes" element={<OpenProgrammes />} />
            </Route>
            <Route
              path="/programme-application/:programmeWindowId"
              element={<ProgrammeApplication />}
            />
            <Route path="/profile" element={<Profile />} />
            <Route path="/programs" element={<Program />} />
            <Route path="/quiz" element={<CareerQuiz />} />
            <Route path="/news" element={<News />} />
            {/* Admin Routes */}
            <Route path="/admin-home" element={<AdminHomePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/learners" element={<Learners />} />
            <Route path="/admin/learners" element={<Learners />} />
            <Route path="/employers" element={<Employers />} />
            <Route path="/user/employers/:id" element={<EmployerDetail />} />
            <Route path="/programme-window" element={<ProgrammeWindow />} />
            <Route
              path="/programme-window/:id"
              element={<ProgrammeWindowDetail />}
            />
            <Route
              path="/programme-window/:windowId/applications"
              element={<ViewApplications />}
            />
            <Route
              path="/programme-window/:windowId/applications/:applicationId"
              element={<ViewApplicant />}
            />

            <Route path="/learnerDetails/:id" element={<LearnerDetails />} />
            <Route path="/programmes" element={<Programmes />} />
            <Route path="/reports" element={<Reports />} />
            {/* Settings removed; merged into Profile */}
            <Route path="/userManagement" element={<UserManagement />} />
            <Route path="/notifications" element={<NotificationPage />} />
            {/* Employer Routes */}
            <Route path="/employer/dashboard" element={<Dashboard />} />
            <Route
              path="/employer/programme-window"
              element={<ProgrammeWindow />}
            />
            <Route
              path="/employer/programme-window/:windowId/applications"
              element={<ViewApplications />}
            />
            <Route
              path="/employer/programme-window/:windowId/applications/:applicationId"
              element={<ViewApplicant />}
            />
            <Route path="/employer/programmes" element={<Programmes />} />
            <Route path="/employer/reports" element={<Reports />} />
            <Route path="/users" element={<Users />} />
            <Route path="/modules" element={<Modules />} />
          </Route>
        </Route>
      </Routes>
    </ThemeProvider>
  );
};

function App() {
  // Initialize theme from localStorage, default to true (light mode)
  const [themeMode, setThemeMode] = useState(() => {
    const savedTheme = localStorage.getItem("themeMode");
    return savedTheme !== null ? JSON.parse(savedTheme) : true;
  });

  const queryClient = new QueryClient({
    defaultOptions: {
      mutations: {
        retry: 0
      },
      queries: {
        retry: 0
      }
    }
  });

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppRoutes themeMode={themeMode} setThemeMode={setThemeMode} />
      </Router>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}

export default App;
