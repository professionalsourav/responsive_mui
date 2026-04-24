import { AppBar, Badge, Box, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

/**@type {import("@mui/material").SxProps} */
const styles = {
    appBar: {
        bgcolor:"netural.main"
    },
    appLogo: {
        borderRadius: 2,
        width: 80,
        ml: 2,
        cursor: "pointer",

    }
}

export const AppHeader = () => {
  return (
    <AppBar position="sticky" sx={styles.appBar}>
      <Toolbar>
        <IconButton onClick={() => console.log("clicked")} color="secondary">
          <MenuIcon />
        </IconButton>
        {/* <Box component="img" sx={styles.appLogo} src="/src/image/pexels-samphan-korwong-6949272.jpg" /> */}
        <Box sx={styles.appLogo}>PARSH</Box>
        <Box sx={{ flexGrow:1}}/>
        <IconButton title="Notification" color="secondary">
          <Badge badgeContent={4} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <IconButton title="settings" color="secondary">
          <SettingsIcon />
        </IconButton>
        <IconButton title="Sign Out" color="secondary">
          <LogoutIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

