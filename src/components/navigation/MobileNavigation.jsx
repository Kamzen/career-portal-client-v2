import * as React from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import { Paper, Stack, styled, Tooltip } from "@mui/material";

import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { Capacitor } from "@capacitor/core";

import HomeIcon from "@mui/icons-material/Home";
import DescriptionIcon from "@mui/icons-material/Description";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import PersonIcon from "@mui/icons-material/Person";
import logo from "../../images/logo_hr_transparent_bg_1.png";
import logo2 from "../../images/logo_hr_blue_bg_transparent.png";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open"
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen
    })
  })
}));

const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    }),
    // marginLeft: `-${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      }),
      marginLeft: 0
    })
  })
);

export default function MobileNavigation({
  children,
  setThemeMode,
  currentTheme
}) {
  const navigate = useNavigate();

  // const [open, setOpen] = React.useState(false);

  const isAndroid = Capacitor.getPlatform() === "android";
  const { pathname } = useLocation();

  const [value, setValue] = React.useState(0);
  const ref = React.useRef(null);

  const routes = ["/", "/programs", "/quiz", "/news", "/profile"];

  const currentTab = routes.indexOf(pathname);

  const navItems = [
    { label: "Home", icon: HomeIcon },
    { label: "Programs", icon: DescriptionIcon },
    { label: "Quiz", icon: MenuBookIcon },
    { label: "News", icon: NewspaperIcon },
    { label: "Profile", icon: PersonIcon }
  ];

  // gradientText previously used for label styles; replaced by icon pill styling

  React.useEffect(() => {
    if (ref.current) {
      // Safely access ownerDocument after the ref is set
      ref.current.ownerDocument.body.scrollTop = 0;
    }
  }, [value]);

  // Load theme from localStorage on mount
  React.useEffect(() => {
    const savedTheme = localStorage.getItem("themeMode");
    if (savedTheme !== null) {
      setThemeMode(JSON.parse(savedTheme));
    }
  }, [setThemeMode]);

  // Save theme to localStorage when it changes
  React.useEffect(() => {
    localStorage.setItem("themeMode", JSON.stringify(currentTheme));
  }, [currentTheme]);

  // Sync value with current route on mount and when pathname or currentTab changes
  React.useEffect(() => {
    setValue(currentTab === -1 ? 0 : currentTab);
  }, [pathname, currentTab]);

  return (
    <Box
      sx={{
        display: { md: "flex", xs: "block", sm: "block" },
        backgroundColor: currentTheme && "#FFFFFF"
      }}
      width="100%"
    >
      <CssBaseline />
      <AppBar
        position="fixed"
        // open={open}
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid lightgray",
          backgroundColor: currentTheme ? "#FFFFFF" : "#121212"
        }}
      >
        <Toolbar sx={{ height: 60 }} disableGutters>
          {/* <Stack direction="row" alignItems="center"> */}
          {/* {pathname === "/home" ? (
            <>
              <Box padding={2}>
                <Typography
                  sx={{ fontSize: 20, color: "#FFFFFF", letterSpacing: 2 }}
                >
                  {pathname.split("/")[1][0].toUpperCase() +
                    pathname.split("/")[1].slice(1)}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <IconButton size="large" onClick={() => navigate(-1)}>
                <ArrowBackIosNewIcon
                  fontSize="large"
                  sx={{
                    color: "#FFFFFF"
                  }}
                />
              </IconButton>

              <Typography
                sx={{ fontSize: 20, color: "#FFFFFF", letterSpacing: 2 }}
              >
                {(pathname === "/" && "Home") ||
                  pathname.split("/")[1][0].toUpperCase() +
                    pathname.split("/")[1].slice(1)}
              </Typography>
            </>
          )} */}
          {/* </Stack> */}
          <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            {currentTheme ? (
              <img
                src={logo}
                height={40}
                alt="FASSET Logo"
                style={{ margin: "auto" }}
              />
            ) : (
              <img
                src={logo2}
                height={40}
                alt="FASSET Logo"
                style={{ margin: "auto" }}
              />
            )}
          </Box>
          <Box mx={"auto"}></Box>
          <Stack direction="row" spacing={2}>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
            >
              <Tooltip title="Set Theme">
                <IconButton
                  onClick={() => setThemeMode(!currentTheme)}
                  size="medium"
                >
                  {currentTheme ? (
                    <DarkModeIcon fontSize="medium" />
                  ) : (
                    <LightModeIcon fontSize="medium" />
                  )}
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Toolbar>
      </AppBar>

      <Main
        // open={open}
        sx={{
          p: 0,
          paddingTop: isAndroid ? "24px" : "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
          minHeight: "100vh",
          boxSizing: "border-box",
          mb: 10
        }}
      >
        {/* {data?.userType === "admin" && <DrawerHeader />} */}
        <Outlet />
      </Main>

      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "stretch",
          pointerEvents: "none"
        }}
      >
        <Paper
          elevation={0}
          sx={{
            pointerEvents: "auto",
            px: 0,
            py: 0.5,
            borderRadius: 0,
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            bgcolor: "background.paper",
            boxShadow: "0 6px 18px rgba(16,24,40,0.06)"
          }}
        >
          {navItems.map((item, i) => {
            const ActiveIcon = item.icon;
            const active = value === i;
            return (
              <IconButton
                key={i}
                onClick={() => {
                  setValue(i);
                  navigate(routes[i]);
                }}
                sx={{
                  flex: 1,
                  p: 1.25,
                  borderRadius: 0,
                  minWidth: 0,
                  minHeight: 56,
                  background: active
                    ? currentTheme
                      ? "#e0e0e0"
                      : "#333"
                    : "transparent",
                  color: active
                    ? currentTheme
                      ? "primary.main"
                      : "#fff"
                    : "gray",
                  boxShadow: active
                    ? "0 10px 30px rgba(28,202,255,0.18)"
                    : "none"
                }}
              >
                <ActiveIcon sx={{ fontSize: 24 }} />
              </IconButton>
            );
          })}
        </Paper>
      </Box>
    </Box>
  );
}
