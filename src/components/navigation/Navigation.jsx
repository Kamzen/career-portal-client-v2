import * as React from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import List from "@mui/material/List";
// import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import MuiDrawer from "@mui/material/Drawer";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Avatar, Tooltip, styled } from "@mui/material";
import { gradientPrimary } from "../../theme";
// import { SignOutButton } from "../SignOutButton";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import BusinessIcon from "@mui/icons-material/Business";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import Badge from "@mui/material/Badge";
import logo from "../../images/logo_hr_transparent_bg_1.png";
import logo2 from "../../images/logo_hr_blue_bg_transparent.png";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import Close from "@mui/icons-material/Close";
import { SignOutButton } from "../SignOutButton";

// AppBar removed; toolbar contents moved into the drawer footer

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: "hidden",
  borderTopRightRadius: 16,
  borderBottomRightRadius: 16
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(9)} + 1px)`,
  borderTopRightRadius: 16,
  borderBottomRightRadius: 16,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(10)} + 1px)`
  }
});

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
      })
      // marginLeft: 0
    })
  })
);

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "center",
  borderRadius: 0
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open"
})(({ theme, open }) => ({
  width: drawerWidth,
  // marginTop: 8,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme)
  })
}));

export default function Navigation({ children, setThemeMode, currentTheme }) {
  const navigate = useNavigate();
  const location = useLocation();

  // removed dropdown menu; avatar navigates to profile page

  const { data } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  const [open, setOpen] = React.useState(false);
  const notificationsCount = 3;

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

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  // Define navigation for Employers
  const employerNav = [
    { title: "Dashboard", icon: DashboardIcon, url: "/dashboard" },
    {
      title: "Programme Window",
      icon: EventAvailableIcon,
      url: "/programme-window"
    },
    { title: "Reports", icon: AssessmentRoundedIcon, url: "/reports" }
  ];

  // Define navigation for Admins
  const adminNav = [
    { title: "Dashboard", icon: DashboardIcon, url: "/dashboard" },
    { title: "Learners", icon: SchoolRoundedIcon, url: "/learners" },
    { title: "Employers", icon: BusinessIcon, url: "/employers" },
    { title: "Programmes", icon: MenuBookRoundedIcon, url: "/programmes" },
    {
      title: "Programme Window",
      icon: EventAvailableIcon,
      url: "/programme-window"
    },
    {
      title: "User Management",
      icon: ManageAccountsRoundedIcon,
      url: "/userManagement"
    },
    { title: "Reports", icon: AssessmentRoundedIcon, url: "/reports" },
    {
      title: "Notifications",
      icon: NotificationsRoundedIcon,
      url: "/notifications"
    }
  ];

  // choose which menu to render based on user type
  const menuToRender =
    data?.userType === "employer"
      ? employerNav
      : data?.userType === "admin"
      ? adminNav
      : [];

  return (
    <Box
      sx={{
        display: { md: "flex", xs: "block", sm: "block" },
        backgroundColor: currentTheme && "#FFFFFF"
      }}
      width="100%"
    >
      <CssBaseline />

      {menuToRender.length > 0 && (
        <Drawer variant="permanent" open={open}>
          <Box
            sx={{ display: "flex", flexDirection: "column", height: "100%" }}
          >
            <DrawerHeader sx={{ justifyContent: "center" }}>
              {data &&
                (data.userType === "admin" || data.userType === "employer") &&
                (open ? (
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    {currentTheme ? (
                      <img src={logo} height={40} alt="FASSET Logo" />
                    ) : (
                      <img src={logo2} height={40} alt="FASSET Logo" />
                    )}
                    <IconButton
                      aria-label="close drawer"
                      onClick={handleDrawerClose}
                      size="small"
                      sx={{ ml: 0.5, p: 0.5 }}
                    >
                      <Close fontSize="medium" />
                    </IconButton>
                  </Box>
                ) : (
                  <IconButton
                    aria-label="open drawer"
                    onClick={handleDrawerOpen}
                    size="medium"
                    sx={{ color: currentTheme ? "#333" : "#fff" }}
                  >
                    <MenuIcon fontSize="medium" />
                  </IconButton>
                ))}
            </DrawerHeader>
            {/* Removed divider below header to eliminate border */}

            <List sx={{ flexGrow: 1 }}>
              {menuToRender.map((listItem) => (
                <ListItem
                  key={listItem.title}
                  disablePadding
                  sx={{ display: "block", borderWidth: 1 }}
                  onClick={() => navigate(`${listItem.url}`)}
                >
                  <ListItemButton
                    centerRipple
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: open ? 2.5 : 0,
                      py: open ? undefined : 0,
                      bgcolor:
                        location.pathname === listItem.url
                          ? undefined
                          : "transparent",
                      backgroundImage:
                        location.pathname === listItem.url
                          ? gradientPrimary
                          : "none",
                      color:
                        location.pathname === listItem.url ? "#fff" : undefined,
                      borderRadius: 2,
                      margin: open ? "0 8px" : "0 auto",
                      width: open ? "auto" : 56,
                      height: open ? "auto" : 56,
                      "&:hover": {
                        bgcolor:
                          location.pathname === listItem.url
                            ? undefined
                            : "transparent"
                      }
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        color:
                          location.pathname === listItem.url
                            ? "#fff"
                            : currentTheme
                            ? "#333"
                            : "#fff",
                        borderRadius: open ? 2 : 3,
                        padding: 0,
                        width: open ? "auto" : 56,
                        height: open ? "auto" : 56,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: open ? 0 : "auto",
                        bgcolor: "transparent",
                        backgroundImage:
                          !open && location.pathname === listItem.url
                            ? gradientPrimary
                            : "none",
                        "&:hover": {
                          bgcolor: "transparent"
                        }
                      }}
                    >
                      {listItem.title.toLowerCase().includes("notification") ? (
                        <>
                          {!open ? (
                            <Badge
                              color="error"
                              overlap="circular"
                              badgeContent={notificationsCount}
                              invisible={!notificationsCount}
                              anchorOrigin={{
                                vertical: "top",
                                horizontal: "right"
                              }}
                              sx={{
                                "& .MuiBadge-badge": {
                                  right: 0,
                                  top: 0,
                                  fontSize: 9,
                                  height: 16,
                                  minWidth: 16,
                                  px: 0.5
                                }
                              }}
                            >
                              <listItem.icon fontSize="medium" />
                            </Badge>
                          ) : (
                            <listItem.icon fontSize="medium" />
                          )}
                        </>
                      ) : (
                        <listItem.icon fontSize="medium" />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        listItem.title.toLowerCase().includes("notification") &&
                        open ? (
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.75
                            }}
                          >
                            <span>{listItem.title}</span>
                            {open && (
                              <Badge
                                color="error"
                                badgeContent={notificationsCount}
                                invisible={!notificationsCount}
                                sx={{
                                  "& .MuiBadge-badge": {
                                    right: -6,
                                    top: 0,
                                    fontSize: 9,
                                    height: 16,
                                    minWidth: 16,
                                    px: 0.5
                                  }
                                }}
                              />
                            )}
                          </Box>
                        ) : (
                          listItem.title
                        )
                      }
                      sx={{
                        opacity: open ? 1 : 0,
                        color:
                          open && location.pathname === listItem.url
                            ? "#fff"
                            : currentTheme
                            ? "#333"
                            : "#fff",
                        ml: open ? 0.5 : 0
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
            <Box
              sx={{
                p: 1.5,
                borderTop: (theme) =>
                  `1px solid ${
                    theme.palette.mode === "light" ? "#eee" : "#2a2a2a"
                  }`,
                display: "flex",
                flexDirection: open ? "row" : "column",
                alignItems: "center",
                justifyContent: open ? "space-between" : "center",
                gap: open ? 1 : 0.5
              }}
            >
              <SignOutButton iconOnly={true} />
              <Tooltip title="Set Theme">
                <IconButton
                  onClick={() => setThemeMode(!currentTheme)}
                  size="medium"
                  sx={{ color: currentTheme ? "#333" : "#fff" }}
                >
                  {currentTheme ? (
                    <DarkModeIcon fontSize="medium" />
                  ) : (
                    <LightModeIcon fontSize="medium" />
                  )}
                </IconButton>
              </Tooltip>

              <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Open profile">
                  <IconButton
                    onClick={() => navigate("/profile")}
                    sx={{ p: 0, bgcolor: "primary.main" }}
                  >
                    <Avatar>{data?.firstName?.charAt(0)?.toUpperCase()}</Avatar>
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          </Box>
        </Drawer>
      )}

      <Main
        open={open}
        sx={
          {
            // py: 10
            // p: 0,
            // paddingTop: isAndroid ? "24px" : "env(safe-area-inset-top)",
            // paddingBottom: "env(safe-area-inset-bottom)",
            // minHeight: "100vh",
            // boxSizing: "border-box",
            // backgroundColor: "#fff"
          }
        }
      >
        {/* {data?.userType === "admin" && <DrawerHeader />} */}
        <Outlet />
      </Main>
    </Box>
  );
}
