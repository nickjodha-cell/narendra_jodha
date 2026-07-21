"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 260;

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: <DashboardRoundedIcon /> },
  { label: "Orders", href: "/orders", icon: <Inventory2RoundedIcon /> },
  { label: "Invoices", href: "/invoices", icon: <ReceiptLongRoundedIcon /> },
  { label: "Collections", href: "/collections", icon: <AccountBalanceWalletRoundedIcon /> },
  { label: "Expenses", href: "/expenses", icon: <PaymentsRoundedIcon /> },
  { label: "Vendor Payments", href: "/vendor-payments", icon: <PaymentsRoundedIcon /> },
  { label: "Employees", href: "/employees", icon: <GroupsRoundedIcon /> },
  { label: "Customers", href: "/customers", icon: <PeopleAltRoundedIcon /> },
  { label: "Vendors", href: "/vendors", icon: <LocalShippingRoundedIcon /> },
  { label: "Programs", href: "/programs", icon: <FolderOpenRoundedIcon /> },
  { label: "Business Units", href: "/business-units", icon: <BusinessRoundedIcon /> },
  { label: "Products", href: "/products", icon: <Inventory2OutlinedIcon /> },
  { label: "Reports", href: "/reports", icon: <AssessmentRoundedIcon /> },
  { label: "Settings", href: "/settings", icon: <SettingsRoundedIcon /> },
];

function NavItemButton({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <ListItemButton
      component={Link}
      href={item.href}
      onClick={onNavigate}
      selected={active}
      sx={{
        borderRadius: 2,
        mb: 0.75,
        py: 1.1,
        color: active ? "primary.main" : "text.secondary",
        bgcolor: active ? alpha("#4f46e5", 0.08) : "transparent",
        "&.Mui-selected": {
          bgcolor: alpha("#4f46e5", 0.1),
          color: "primary.main",
        },
        "&:hover": {
          bgcolor: active ? alpha("#4f46e5", 0.12) : alpha("#4f46e5", 0.04),
        },
      }}
    >
      <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>{item.icon}</ListItemIcon>
      <ListItemText
        primary={
          <Typography variant="body2" sx={{ fontWeight: active ? 700 : 500 }}>
            {item.label}
          </Typography>
        }
      />
    </ListItemButton>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeLabel = useMemo(() => {
    const current = navItems.find(
      (item) => item.href === pathname || (item.href !== "/" && pathname?.startsWith(item.href))
    );

    return current?.label ?? "Dashboard";
  }, [pathname]);

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        bgcolor: "background.paper",
        borderRight: `1px solid ${alpha("#4f46e5", 0.08)}`,
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ px: 3, py: 3, alignItems: "center" }}>
        <Avatar sx={{ bgcolor: "primary.main", width: 44, height: 44, fontWeight: 700 }}>
          BP
        </Avatar>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            BizPulse
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Business Control Center
          </Typography>
        </Box>
      </Stack>
      <Divider />
      <List sx={{ px: 1.25, py: 1.5 }} disablePadding>
        {navItems.map((item) => (
          <NavItemButton
            key={item.href}
            item={item}
            active={item.href === pathname || (item.href !== "/" && pathname?.startsWith(item.href))}
            onNavigate={() => setMobileOpen(false)}
          />
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          bgcolor: "background.paper",
          color: "text.primary",
          borderBottom: `1px solid ${alpha("#4f46e5", 0.08)}`,
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 68, md: 76 } }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="open drawer"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 2, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {activeLabel}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Performance command center for modern teams
            </Typography>
          </Box>

          <Avatar sx={{ bgcolor: "secondary.main", width: 38, height: 38, fontWeight: 700 }}>
            AL
          </Avatar>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isMobile ? "temporary" : "permanent"}
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "none",
              boxShadow: isMobile ? theme.shadows[8] : "none",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, lg: 4 },
          pt: { xs: 10, md: 12 },
          minWidth: 0,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
